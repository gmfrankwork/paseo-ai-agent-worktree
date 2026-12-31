# LAB-041｜用一个反例验证本地质量检查

[全部 50 课](README.md) · 上一步：[LAB-040](040-planning.md)

## 1. 实验基本信息
基础 · Bash 终端，准备 5 分钟、操作 15 分钟。检查器说通过，究竟能抓住什么错误？在一次性克隆里让同一个检查先成功、再失败、最后恢复。不向 GitHub 写入。

## 2. 学习目标
1. 取得可追溯的干净基线，记录每轮退出状态。
2. 用独立命令确认故障来自「书屿」脚本，而非缺工具或课程不完整。

## 3. 实验前置条件
macOS 或 Linux、Bash、Git 2.31+、Python 3.9+、Node.js 18+。已有可信的完整 50 课 Git 仓库且能写临时目录；缺仓库先看[获取完整教材并核对目录](../docs/field-guide/materials.md)。第 004 课的个人练习库和不带历史的 ZIP 都不能作为这里的克隆来源。教材就绪后才可离线。不需要账号、网络或安装项目依赖。

## 4. 实验开始前的状态
Bash、原教程库根目录，只读核对环境和已提交的检查器：

```bash
pwd
git rev-parse --show-toplevel HEAD
git status -sb -uall
git --version && bash --version && python3 --version && node --version
git show HEAD:scripts/check_course.py
```

前两处目录应一致；记下完整提交 ID、分支和原有状态。翻页按空格，退出按 `q`。确认脚本可信且包括 JavaScript 检查；缺文件或不确定版本就停，不能用散落的未提交文件凑齐课程。

## 5. 相关概念与工作原理
退出状态（Exit Status）是命令交给终端的结果，通常 `0` 表示成功。`$?` 只反映紧前一条命令。语法检查只判断代码能否解析，不会真的打开浏览器借书。

## 6. 实验操作步骤

### 6.1 隔离原仓库
Bash、原教程库根目录，以下只在全新临时目录创建练习库。保持同一窗口；每块失败就停。

```bash
lab=$(mktemp -d) && git clone --no-local . "$lab/course" && cd "$lab/course"
```

`.` 是本地来源，`--no-local` 不用本地硬链接优化；引号保护含空格的路径。克隆的 `origin` 仍可能指向原库，绝不推送。

Bash、新克隆根 `course/`，确认入口；后四课需要新副本时也可只重做第 4 节和本小节。

```bash
pwd && git rev-parse --show-toplevel HEAD && git status -sb -uall
git ls-files --error-unmatch apps/library-demo/js/dashboard.js
```

路径必须是新根，提交等于原记录，状态只有分支行，最后列出目标文件。不符不写。编辑器可用 `File → Open Folder…` 只打开新根，菜单随版本变化，未实测；不确定就取消。

### 6.2 先跑正例
Bash、新克隆根，运行标准库脚本并立即取状态：

```bash
python3 scripts/check_course.py; printf 'exit=%s\n' "$?"
```

预期汇总含 `50 课`、`0 项错误`，并有 `exit=0`。检查涵盖动态课表、16 节、前后课、Markdown 相对链接和 Bash、JavaScript 语法。首次就失败请直接转第 9 节。

### 6.3 只制造一处错误
Bash、新克隆根，确认无其他编辑且基线可从 `HEAD` 读取后，给首页脚本末尾追加未闭合的括号。不要在原库执行。

```bash
printf '\nvoid (\n' >> apps/library-demo/js/dashboard.js
```

Bash、新克隆根，先看差异，再单独检查文件：

```bash
git diff -- apps/library-demo/js/dashboard.js
node --check apps/library-demo/js/dashboard.js; printf 'node=%s\n' "$?"
```

差异只能是本次追加。`--check` 不执行脚本，预期语法错误且状态非零。重跑第 6.2 节，必须也非零并能定位该文件；若仍为零，保留反例，不能宣称检查有效。

## 7. 真实项目案例
[结业案例](../cases/graduation.md)中，父任务 #54 把检查器交给 C #57，把本课交给 E #60。[C 的成功运行](https://github.com/gmfrankwork/paseo-ai-agent-worktree/actions/runs/52454385897)只覆盖 35 课，不能替代这里的 50 课基线。追加括号是教学反例，不是项目故障。

## 8. 不同方案对比
单文件检查快，适合定位；全量检查慢一些，却能发现跨课断链。二者都不验证键盘焦点和借还流程。

## 9. 常见问题与解决方法
`command not found` 表示找不到程序；重查第 4 节版本，不把环境失败算作反例。若首轮报断链，核对课程、案例和提示词是否属于同次完整集成，再换可信副本重跑。

## 10. 异常恢复方法

> [!CAUTION]
> 下步会覆盖单个文件的未暂存修改。只允许在新克隆中，且第 6.1 节状态复查仅有该文件未暂存、差异恰为追加内容、编辑器无未保存工作时执行。否则保留现场，另建副本。

Bash、新克隆根，先用 `git show HEAD:apps/library-demo/js/dashboard.js` 只读确认原件可读，再从该提交恢复这个文件：

```bash
git restore --source=HEAD --worktree -- apps/library-demo/js/dashboard.js
```

重做第 6.1 节的只读核对和第 6.2 节，预期干净且返回零。恢复不等于反例曾被检出。

## 11. 实验验收清单
- [ ] 记录版本、提交、相对文件名和三轮实际状态，符合零、非零、零。
- [ ] 独立检查指向同一文件；原库状态与起点一致，浏览器行为未测。

## 12. AI 辅助操作提示词
手工核对后，可用[结业提示词](../prompts/graduation.md)或以下只读问题，由人复核原输出：

```text
你是 LAB-041 复核员。仅看我给的 course/ 分支、提交、状态和三轮脱敏输出。
按轮列预期、实际、证据与未测项，区分缺工具和语法失败。缺基线就停。
不调用工具、不读写仓库、不联网，不代替我恢复。
```

## 13. 独立练习
若三轮状态是 `0、127、0`，中间只有 `python3: command not found`，写出结论与补测步骤。

## 14. 参考答案
未证明检出错误。先核对终端和解释器，再在新克隆重做第 6 节，要求中轮有目标脚本语法证据，最后依第 10 节恢复。

## 15. 实验总结
留下提交、故障位置、退出状态和恢复证据。只有故障原因也吻合，非零才是有效反例。

## 16. 下一节学习内容
带着干净基线去 [LAB-042](042-actions.md)，看托管检查何时执行、需要哪些权限。
