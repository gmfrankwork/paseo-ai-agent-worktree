"""从仓库根目录运行；只解析教材，不执行示例。"""

import os
from pathlib import Path
import re
import stat
import subprocess
import sys
from urllib.parse import unquote

ROOT = Path.cwd()
LABS = Path('labs')
DEMO = Path('apps/library-demo/js')
INDEXES = (Path('README.md'), LABS / 'README.md')
FENCE = re.compile(r' {0,3}(`{3,}|~{3,})(.*)')
INLINE = re.compile(r'(`+)(?!`).*?(?<!`)\1(?!`)')
DEST = r'(<[^>\n]+>|(?:[^\s()]|\([^()\n]*\))+)'
LINK = re.compile(r'\[[^\]\n]*\]\(\s*' + DEST + r'''(?:\s+["'][^\n]*?["'])?\s*\)''')
REFERENCE = re.compile(r'^ {0,3}\[[^\]]+\]:\s*' + DEST)
ROW = re.compile(r'^\|\s*\[(LAB-(\d{3})(?!\d)[^\]]*)\]\(([^)]+)\)\s*\|(.*)')


class Checks:
    def __init__(self):
        self.errors = []
        self.blocks = 0

    def sources(self):
        """从根目录逐层遍历，不跟随链接；只从已核验的文件描述符读取。"""
        def walk_error(exc):
            self.errors.append(f'{exc.filename}: 无法遍历目录：{exc.strerror}')

        for base, dirs, files, parent in os.fwalk('.', onerror=walk_error, follow_symlinks=False):
            dirs[:] = sorted(name for name in dirs if name != '.git')
            for name in sorted(dirs + files):
                path = Path(base) / name
                wanted = (path.suffix == '.md' or
                          (path.parent == LABS and path.suffix == '.sh') or
                          (path.is_relative_to(DEMO) and path.suffix == '.js'))
                try:
                    mode = os.stat(name, dir_fd=parent, follow_symlinks=False).st_mode
                    if stat.S_ISLNK(mode):
                        if name in dirs:
                            dirs.remove(name)
                        self.errors.append(f'{path}: 不允许符号链接')
                        continue
                    if not wanted:
                        continue
                    if not stat.S_ISREG(mode):
                        self.errors.append(f'{path}: 不是普通文件')
                        continue
                    # 相对于当前目录打开单个文件名，避免重新解析父路径。
                    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
                    with os.fdopen(os.open(name, flags, dir_fd=parent), 'rb') as stream:
                        if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode):
                            self.errors.append(f'{path}: 打开后不是普通文件')
                            continue
                        source = stream.read().decode('utf-8').replace('\r\n', '\n')
                except (OSError, UnicodeError) as exc:
                    self.errors.append(f'{path}: 无法读取：{exc}')
                    continue
                yield path, source

    def syntax(self, location, command, source):
        # 只传入源码和 PATH，不继承 BASH_ENV、NODE_OPTIONS 等启动选项。
        result = subprocess.run(command, input=source, text=True, capture_output=True,
                                env={'PATH': os.environ['PATH']}, timeout=15)
        if result.returncode:
            self.errors.append(f'{location}: {command[0]} 语法错误：{result.stderr.strip()}')

    def link(self, path, line, url):
        url = url.strip('<>')
        if re.match(r'^[a-zA-Z][\w+.-]*:|^//', url):
            return
        name = unquote(re.split(r'[?#]', url, 1)[0])
        if not name:
            return
        target = ROOT / path.parent
        for part in Path(name).parts:
            target = target.parent if part == '..' else target / part
            if not target.is_relative_to(ROOT) or target.is_symlink():
                self.errors.append(f'{path}:{line}: 相对路径越界或含符号链接：{url}')
                return
        if not target.exists():
            self.errors.append(f'{path}:{line}: 相对路径不存在或越界：{url}')

    def markdown(self, path, source):
        """保留行号，屏蔽代码后再检查链接、目录和课程结构。"""
        lines = source.splitlines(keepends=True)
        marker = None
        for n, line in enumerate(lines, 1):
            if marker:
                if closing.fullmatch(line):
                    if bash:
                        self.blocks += 1
                        self.syntax(f'{path}:{start}', ['bash', '-n'], ''.join(body))
                    marker = None
                else:
                    body.append(line)
            elif match := FENCE.match(line):
                marker, info = match.groups()
                closing = re.compile(r' {0,3}' + marker[0] + '{%d,}' % len(marker) + r'\s*')
                bash = info.lower().split()[:1] == ['bash']
                start, body = n, []
            elif not line.startswith(('    ', '\t')):
                text = INLINE.sub(' ', line)
                if path not in INDEXES or not ROW.match(line):
                    lines[n - 1] = text
                for link in LINK.finditer(text):
                    self.link(path, n, link[1])
                if ref := REFERENCE.match(text):
                    self.link(path, n, ref[1])
                continue
            lines[n - 1] = '\n'
        if marker:
            self.errors.append(f'{path}:{start}: 代码围栏未闭合')
        return ''.join(lines)

    def catalog(self, docs, lessons):
        tables = []
        for path in INDEXES:
            rows = []
            for line in docs.get(path, '').splitlines():
                if match := ROW.match(line):
                    label, number, href, goal = match.groups()
                    rows.append((number, path.parent / href, label, goal.strip()))
            actual = [(number, target) for number, target, _, _ in rows]
            if actual != list(lessons.items()):
                self.errors.append(f'{path}: 逐课表编号、顺序或路径与课程文件不一致')
            tables.append(rows)
        if tables[0] != tables[1]:
            self.errors.append('README.md 与 labs/README.md 的逐课表不一致')

    def course(self, docs):
        lessons = {}
        for path in sorted(docs):
            if path.parent != LABS or path.name in ('README.md', 'LAB_TEMPLATE.md'):
                continue
            match = re.fullmatch(r'(\d{3})-.+\.md', path.name)
            if not match or match[1] in lessons:
                self.errors.append(f'{path}: 文件名不规范或编号重复')
                continue
            lessons[match[1]] = path
        numbers = [f'{i:03}' for i in range(1, len(lessons) + 1)]
        if not lessons or list(lessons) != numbers:
            self.errors.append('labs/: 课程须从 001 连续编号')
        self.catalog(docs, lessons)
        for number, path in lessons.items():
            text = docs[path]
            if not re.match(rf'^# LAB-{number}(?!\d)', text):
                self.errors.append(f'{path}: 标题编号应为 LAB-{number}')
            sections = re.split(r'^##[ \t]+(.+)$', text, flags=re.M)
            headings = sections[1::2]
            if len(headings) != 16 or any(not re.match(rf'{i}\.\s+\S', h)
                                          for i, h in enumerate(headings, 1)):
                self.errors.append(f'{path}: 应依次包含第 1～16 节')
                continue
            header, end = sections[0], sections[-1]
            for step, label in ((-1, '上一步'), (1, '下一步')):
                adjacent = f'{int(number) + step:03}'
                markers = list(re.finditer(label + r'[：:]\s*', header))
                if adjacent not in lessons:
                    if any(header[m.end():].startswith('[LAB-') for m in markers):
                        self.errors.append(f'{path}: 多余的{label}课程链接')
                    continue
                name = re.escape(lessons[adjacent].name)
                # 图片和转义的左方括号都不是可点击的课程导航。
                expected = re.compile(rf'(?<![!\\])\[LAB-{adjacent}(?!\d)[^\]\n]*(?<!\\)\]\({name}\)')
                if (step == -1 and not markers) or any(not expected.match(header, m.end())
                                                       for m in markers):
                    self.errors.append(f'{path}: 页首{label}应指向 LAB-{adjacent}')
                if step == 1 and not expected.search(end):
                    self.errors.append(f'{path}: 第 16 节应链接 LAB-{adjacent}')
        return len(lessons)

    def run(self):
        docs = {}
        scripts = javascript = 0
        for path, source in self.sources():
            if path.suffix == '.md':
                docs[path] = self.markdown(path, source)
            elif path.suffix == '.sh':
                scripts += 1
                self.syntax(path, ['bash', '-n'], source)
            else:
                javascript += 1
                self.syntax(path, ['node', '--check'], source)
        count = self.course(docs)
        if not scripts or not javascript:
            self.errors.append('缺少 labs/*.sh 或书屿 JavaScript 文件')
        for error in self.errors:
            print(error, file=sys.stderr)
        print(f'{count} 课，{len(docs)} 份 Markdown，{self.blocks} 个 Bash 块，'
              f'{scripts} 个 Shell 脚本，{javascript} 个 JS 文件，{len(self.errors)} 项错误')
        return int(bool(self.errors))


if __name__ == '__main__':
    sys.exit(Checks().run())
