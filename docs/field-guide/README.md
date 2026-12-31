# 开始练习｜环境与学习路线

[返回项目首页](../../README.md) · [第一次学习](../../START_HERE.md) · [安装与配置](../getting-started/README.md) · [取得教材克隆](materials.md) · [全部 50 课及验收目标](../../labs/README.md)

**基础篇 LAB-001～013**：在自己的 GitHub 练习库创建父子任务，交付 `docs/book.md` 和 `examples/book.txt`，通过 PR 集成到 develop，证明 main 未改动。本次练习不实现借阅接口，不需要运行数据库。正式项目的两份文件是教程规范与模板，练习故意换成更小的书目示例。

**并行篇 LAB-014～025**：从同一提交创建六棵任务树，分别接入 Paseo 工作区，分配四个开发 Agent、一个审核 Agent 和一个教程 Agent。用组合测试与审核证据做复盘。

**对照篇 LAB-026～029**：从 [026](../../labs/026-solo.md) 新建临时沙盒，比较提交边界，再回到自己的独立练习库观察 Paseo 如何创建工作树。

**集成篇 LAB-030～033**：准备 Bash、Git 2.31+、Node.js 18+，从 [030](../../labs/030-same-line.md) 创建新沙盒。无需推送权限；先练冲突处理，再比较两种集成顺序。

**接管篇 LAB-034～035**：用 [034](../../labs/034-handoff.md) 准备一次性仓库和本地裸库，先识别交付进度，再核对归档与恢复边界。Paseo 实验只使用专用空白工作区。

**管理篇 LAB-036～040**：从[看板](../../labs/036-board.md)开始。没有 Projects 权限时读[离线快照](../../tools/README.md)，把依赖方向和里程碑分母算清楚。

**验证篇 LAB-041～045**：在包含新课的完整克隆中准备 Python 3.9+、Git、Bash、Node.js 18+ 和浏览器。用[本地检查](../../labs/041-local-checks.md)先抓住错误，再在回环地址练习版本切换。无需启用 Pages。

**结业篇 LAB-046～050**：从[任务契约](../../labs/046-contracts.md)开始，按[结业标准](../../labs/050-capstone.md)交接。保留教材克隆，通过本地 `v0.3.0` 标签提取练习起点；不要在已改造的页面重复添加跳转链接。只有 ZIP 时没有 Git 历史，先完成克隆。

## 选入口

- **第一次操作**：从 [LAB-001](../../labs/001-repository.md) 顺序完成。浏览器打开自己的 GitHub，不要在案例仓库点写入按钮。
- **手上已有多个工作树**：先读 [006](../../labs/006-isolation.md)、[007](../../labs/007-paseo.md) 的只读检查。切勿照抄写入步骤到现有仓库。
- **只想排查同步问题**：直接读 [三次快照](../../cases/issue-3.md) 和 [FAQ](../../faq/field-guide.md)。
- **想让 AI 做重复劳动**：先读 [授权模板](../../prompts/handbook.md)。不使用 AI 也可完成 Git 主线。

## 准备环境

macOS 示例：打开“应用程序 → 实用工具 → 终端”，每次粘贴一组；不要复制提示符。任意目录执行 `git --version`，本课按 Git 2.31+ 编写。没有 Git 时先按 [Git 安装说明](https://git-scm.com/downloads) 安装。用 [GitHub 认证指南](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github) 配置 HTTPS 凭据助手或已有 SSH。网页已登录不代表终端已经认证。Paseo 使用已有主机连接和无配置 Agent，无需自定义架构师、插件或专用模型。

所有短 ID、界面语言、时间、任务编号均以自己的结果为准。`~/project/book-flow-lab/` 是**练习容器**，不是 Git 仓库。遇到命令报错、意外文件、分支名不符就停，记录最后一步和脱敏输出，不运行强制清理。

## 从基础篇切换到并行篇

完成 [LAB-013](../../labs/013-cleanup.md) 后，核对[基础篇验收表](verification.md)。只需保留平级的 `main/` 和 `develop/`，确认本地 `develop` 与远端一致。无需恢复旧任务树，也不必让 `main` 包含练习改动。

从 [LAB-014](../../labs/014-task-design.md) 开始设计新任务。只练调度可先看[角色提示词](../../prompts/parallel.md)；自己编写页面需要 HTML、CSS 和 JavaScript 基础。对照[真实案例](../../cases/parallel-library.md)时，请用自己的提交号和任务编号。

## 途中可以停在哪里？

| 检查点 | 留下的证据 | 下次从哪继续 |
|---|---|---|
| 第一次 PR 后 | 两份 README 相同，develop 多出合并提交 | 004 |
| 双工作树就绪 | 公共目录相同，Index 路径不同 | 007 |
| 提交之前 | 两个新增文件、开发树之外无变化 | 010 |
| 远端已合并 | PR 已 Merged、合并提交号 | 012 |
| 基础篇收尾 | 本地与远端 develop 一致，子任务关闭 | [014](../../labs/014-task-design.md) |
| 六棵树接入后 | 每个工作区的路径、分支和起点已核对 | [019](../../labs/019-parallel-start.md) |
| 四个功能 PR 就绪 | 记录每个 PR 的提交号 | [023](../../labs/023-ai-review.md) |
| 临时联调后 | 测试记录对应指定的四个版本 | [025](../../labs/025-retrospective.md) |

[目录设计对比](worktrees.md) · [单任务案例](../../cases/issue-3.md) · [基础篇验收表](verification.md) · [编写规范](../WRITING_GUIDE.md) · [实验模板](../../labs/LAB_TEMPLATE.md)
