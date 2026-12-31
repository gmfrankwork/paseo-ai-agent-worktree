# LAB-050｜结业项目：让陌生读者用键盘直达「书屿」正文

[全部 50 课](README.md) · 上一步：[LAB-049](049-gates.md)

## 1. 实验基本信息

进阶 · 本地独立项目，准备 15 分钟、操作约 60 分钟，不含安装。交给一位从未看过对话的读者：只凭你的交接单，他能定位版本，重做四页验收，并判断能否放行吗？不要求账号、AI、远端或公开站点。

## 2. 学习目标

从未改的应用起点拆分并交付键盘跳转，不改借阅业务。用本地证据评分，把真实操作、纸面模拟和未验证项分开。

## 3. 实验前置条件

准备 macOS 或 Linux、Bash、Git 2.31+、`tar`、Python 3.9+、浏览器和可写的系统临时目录。先读 [任务契约](046-contracts.md)、[只读调度](047-dispatch.md)、[并发交接](048-parallel.md) 和 [验收门禁](049-gates.md)。只在自己的全新个人练习库或全新临时仓库做。下面选后者。最新版教程库只读，教学工具在最新版；从 `v0.3.0` 只取未加跳转的应用。若已跟做建库，先核对保存的起点与现场，从未完成的步骤继续，不重复初始化、建树或在现成版本重复开发。

## 4. 实验开始前的状态

在最新版教程库根目录的 Bash，按 LAB-046 第 4、6.1 节记录源 ID、初始状态和四对 `shell`、`main`，确认没有跳转类或目标。缺标签就找含标签的可信副本，不切换或重置当前库。按 LAB-047 查 Python 版本、用最新版计划手排两个槽位，记录是否实际运行工具。

## 5. 相关概念与工作原理

版本快照只带指定提交里的文件，不带原库历史、远端或未保存修改。因此要分别记录源 ID、练习首次提交 S 和最终候选 R。能重放的是这条证据链，不是原作者的聊天过程。

## 6. 实验操作步骤

**建立个人起点。** 同一 Bash、教程库根目录，逐行执行。先确认 `tar` 可用，`mktemp -d` 返回系统临时区内全新空目录，才导出应用到新建的 `practice/`。保留双引号；`pipefail` 让导出端出错也算失败，任一步失败就停。

```bash
command -v tar
root=$(mktemp -d) && printf '%s\n' "$root" && ls -a "$root"
mkdir "$root/practice" && (set -o pipefail; git archive --format=tar v0.3.0 -- apps/library-demo | tar -x -C "$root/practice")
```

同一 Bash、教程库根目录执行 `cd "$root/practice"`。成功后在新目录用 `pwd -P` 和 `ls -a` 确认位置及仅有 `apps/`；`git rev-parse --show-toplevel` 必须报 `not a git repository`（不是 Git 仓库），否则停。在该新 `practice/` 的 Bash 初始化并检查快照：

```bash
git init -b develop && git add -- apps/library-demo
git diff --cached --name-only && git diff --cached --check
```

仅应用文件且空白检查成功，才在 `practice/` 的 Bash 执行 `git -c user.name=Student -c user.email=student@example.invalid commit -m '练习：保存书屿原始应用'`。`-c` 仅为本次命令指定虚构身份，不改全局配置。

**到这里先停。** 保留同一个 Bash 窗口和 `root`，去 [048](048-parallel.md) 第 4～6 节记录首次提交 S、建 `a/` 和 `b/`，再去 [049](049-gates.md) 第 6.3 节做纸面判断。

**独立交付。** 已从 049 回来？确认当前位置是这次的 `practice/`，核对 S 和两棵任务树。不重复前面的建库或建树命令。

1. 写出负责人、文件、依赖、验收和停手条件。可一人分两轮完成；排班和换班记为模拟，两个目录和差异按实际记录。
2. 编辑器 → 打开文件夹 → 本次 `a/` 或 `b/`，确认目录再保存，选错就取消。A 只动四页，在导航前加 `.skip-link` 指向唯一 `#main-content`，让正文可接收焦点。B 只改 `css/common.css`，平时不占布局，聚焦可见且不被挡住。菜单因编辑器版本而异，未实测。先自行设计，卡住再查 [LAB-046](046-contracts.md) 和[应用说明第 5 节的 CSS 参考](../apps/library-demo/README.md)。
3. 在 `practice/` 的 Bash 用下列命令逐行审查、暂存并提交。每次先看状态和差异，确认只有预期内容才暂存；暂存后再看全文和空白检查，任一异常不提交。`-C` 指定平级任务树。

```bash
git -C ../a status -sb -uall && git -C ../a diff
git -C ../a add -- apps/library-demo/{index,books,readers,loans}.html
git -C ../a diff --cached && git -C ../a diff --cached --check
git -C ../a -c user.name=Student -c user.email=student@example.invalid commit -m '练习：四页提供正文入口'
git -C ../b status -sb -uall && git -C ../b diff
git -C ../b add -- apps/library-demo/css/common.css
git -C ../b diff --cached && git -C ../b diff --cached --check
git -C ../b -c user.name=Student -c user.email=student@example.invalid commit -m '练习：聚焦时显示入口'
```

**本地集成。** 重做 LAB-048 第 6.2 节，现应两树干净、各有新 ID。按 LAB-049 第 6.1 节命令块前三行核对 S 和清单。确认 `practice/` 仍是干净的 `develop`、指向 S，作者均停写。保留 S 和两条任务分支作恢复依据；未确认差异和合并权限就停。在 `practice/` 的 Bash 逐行执行，先仅允许快进到 A，再合入 B，冲突就停：

```bash
git -c user.name=Student -c user.email=student@example.invalid merge --ff-only feature/demo-links
git -c user.name=Student -c user.email=student@example.invalid merge --no-edit feature/demo-access && git rev-parse HEAD
```

记 R。按 LAB-049 从第 4 节开始完整复核和试用。自测表每行填“页名｜宽度｜首次 Tab｜Enter 目标｜再 Tab 落点｜实际与预期｜结论”，四页两种宽度共八行。另查正常导航仍可用。停止服务，不推送、不发布。

## 7. 真实项目案例

[结业案例](../cases/graduation.md)：[#54](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/54) 与七个子项关联到里程碑“进阶结业｜LAB-036～050”。真实 G 等 A、B、C；练习只集成应用 A、B，不冒充 C 的检查或 G 的验收。实际 PR、运行与待验证项以案例为准。

## 8. 不同方案对比

本地实践能证明提交和键盘表现；纸面可以演练分工、拒收与回退，但不能给实操项打分。没有第二人时写“本人自测，独立复核待办”，不虚构审查、智能体并发、线上检查或部署。

## 9. 常见问题与解决方法

缺少 `tools/` 是应用快照的预期结果，回最新版教程根只读查工具。若首个 Tab 不见链接，先核对浏览器键盘设置、链接位置与焦点样式，再重测，不靠鼠标点中代替。

## 10. 异常恢复方法

建树中途关闭窗口，先按 [048 第 10 节](048-parallel.md) 找回原有现场；不要重做初始化。停写并记录最后成功的 ID、三树状态和失败步骤；保留现场、备份独有改动并验读。不重复合并、不清理。需要重来时另开全新环境按第 6 节重建，对照 S 的文件内容而非要求新 ID 相同。临时目录不是长期备份。

## 11. 实验验收清单

每项 20 分，仅有实际证据才计，满分 100，至少 80 且前三项必过。越界写入、冒充实测或缺少四页键盘证据均暂不结业。

- [ ] 源版本、S、A、B、R 可查，两个任务树和五文件归属正确。
- [ ] 四页两种宽度八行均能用键盘跳过导航，常规导航仍可用。
- [ ] 交接单含环境、相对目录、版本、启动与停止方法、未测项和放行判断。
- [ ] 给出两轮排班推理、停写记录和一次明确标为模拟的失败恢复方案。
- [ ] 陌生读者仅凭交接单独立复测，返回实际版本、结果与缺口。

## 12. AI 辅助操作提示词

自评后可对照[结业提示词](../prompts/graduation.md)，只贴脱敏材料：

```text
你是陌生读者，仅按我贴的 practice/ develop 交接单和五项标准列出证据缺口与分数。
模拟不算实测，必过项缺失就停。不调用工具、不接入仓库、不改文件或代签。试读不算独立复测。
```

## 13. 独立练习

模拟：八行都通过，交接人只记了分支名，次日分支又前进一次。能否用今天的 ID 补昨天的表？给出补救方案。

## 14. 参考答案

不能。先从原始日志找当时的 R，核对是否有同版测试记录；无法对应就把旧表标为版本不明，固定新的候选，重新验收并另记结果。

## 15. 实验总结

复盘写三句：“最先发现的偏差是……”“让我改变决定的证据是……”“下次派工前我会补上……”。附实际得分、未通过项、负责人和下次复测条件，不公开私人路径或凭据。

## 16. 结业

交给读者一份不依赖聊天的交接单，自己保留可恢复的练习成果。至此 50 课结束；需补练时回到[全部 50 课](README.md)按缺口选课。
