"""从 GitHub REST 只读获取一级子任务；也可从匿名示例读取，不更改 Issue。"""
import argparse
import json
from pathlib import Path
import re
import subprocess
import sys


def fetch(repo, issue):
    if not re.fullmatch(r'[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+', repo) or any(part in ('.', '..') for part in repo.split('/')):
        raise ValueError('请使用 OWNER/REPO')
    if not issue or issue <= 0:
        raise ValueError('请提供正整数 --parent')
    endpoint = f'repos/{repo}/issues/{issue}/sub_issues?per_page=100'
    run = subprocess.run(['gh', 'api', '--method', 'GET', '--paginate', endpoint, '--jq', '.[] | @json'],
                         check=True, capture_output=True, text=True, timeout=60)
    return [json.loads(line) for line in run.stdout.splitlines() if line.strip()]


def summarize(items):
    if not isinstance(items, list) or not items:
        raise ValueError('未取到一级子任务，不能推断已完成')
    lines = []
    complete = 0
    seen = set()
    for item in sorted(items, key=lambda x: (x['repository_url'], x['number'])):
        number = item['number']
        match = re.fullmatch(r'https://api\.github\.com/repos/([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)', item['repository_url'])
        if not match or type(number) is not int or number < 1:
            raise ValueError('来源或编号异常')
        repo = match[1]
        key = (repo.casefold(), number)
        if key in seen:
            raise ValueError('分页重复，重新获取快照')
        seen.add(key)
        count = (item.get('issue_dependencies_summary') or {}).get('blocked_by')
        if item['state'] == 'closed':
            if item.get('state_reason') == 'completed':
                state = '完成'
                complete += 1
            else:
                state = '关闭，核对原因'
        elif item['state'] != 'open' or type(count) is not int or count < 0:
            state = '待核实'
        elif count:
            state = f'阻塞 {count}'
        else:
            state = '开放，待分诊'
        title = ''.join(c if c.isprintable() else ' ' for c in item['title'])
        lines.append(f'{repo}#{number}\t{state}\t{title}')
    return '\n'.join(lines + [f'一级子任务明确完成：{complete}/{len(items)}（非里程碑进度）'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument('--repo')
    source.add_argument('--file', type=Path)
    parser.add_argument('--parent', type=int)
    args = parser.parse_args()
    try:
        if args.file:
            items = json.loads(args.file.read_text(encoding='utf-8'))
        else:
            items = fetch(args.repo, args.parent)
        print(summarize(items))
    except (ValueError, KeyError, TypeError, AttributeError, OSError, subprocess.SubprocessError) as exc:
        print(f'无法确认快照（{type(exc).__name__}）：检查 gh 登录、读取权限、编号和输入格式。', file=sys.stderr)
        sys.exit(1)
