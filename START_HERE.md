# 第一次来？先完成一次自己的交付

[首页](README.md) · [50 课进度表](LEARNING_CHECKLIST.md) · [按需准备工具](docs/getting-started/README.md) · [找 AI 助教](prompts/learning-assistant.md)

**今天只做一件事：让自己写的一句话，通过一次审核请求，从 `main` 进入 `develop`。** 只要浏览器和一个能建仓库的 GitHub 账号。不用先装 Git、买 AI 服务、下载代码或 Fork（复制一份）本教材。没有账号？先看[账号准备](docs/getting-started/GitHub.md)。

## 第一小时怎么学

**建库前，已有账号也先检查一次**：GitHub 头像 → `Settings → Emails`，按[账号指南第 2 节](docs/getting-started/GitHub.md)核对 `Keep my email addresses private`。初始化 README 就会创建第一次提交，事后修改设置不会改掉已有提交。

打开两个浏览器标签页。左边读教材，右边操作**自己账号下的新仓库**。再打开一份私人笔记，记下仓库名和每次实际看到的结果。不要把账号凭据或完整终端记录发出来。

| 在左边打开 | 在右边做 | 看到什么才继续 |
|---|---|---|
| [001 创建仓库](labs/001-repository.md) | GitHub 右上角 `+ → New repository`，自己的账号，填 `book-flow-lab`，选 Private，开启 README，再创建。 | `Code` 页有 `main` 和 `README.md`；能点开第一次提交并记下短编号。只看到 Quick setup？查第 001 课第 10 节。 |
| [002 让两条分支不同](labs/002-branches.md) | 先建 `develop`，再回 `main` 修改一句话。 | 在分支选择器来回切换，只有 `main` 能看到新句子。若两边都有，先查创建分支和修改的先后顺序。 |
| [003 让改动进入 develop](labs/003-first-pr.md) | 建 Pull Request（PR，合并请求）。核对接收方 `base: develop` 和来源 `compare: main`，再按课文完成合并。 | PR 显示 `Merged`，两个分支都能读到那句话。不要求提交号相同。 |

只完成第 001 课也可以停。下次先找自己的仓库，确认上次的结果还在，再点下一课。**如果只能复述按钮名称，试着关掉教材，解释为什么第 002 课只有一边改变。**

## 现在该从哪一课开始？

按你能拿出来的成果选，不按“我大概懂了”跳课。

| 你手上有什么 | 接下来做什么 |
|---|---|
| 有 GitHub 仓库，但电脑上还没有代码 | 先看[终端](docs/getting-started/Terminal.md)和 [Git 安装与认证](docs/getting-started/Git.md)，再做 [004](labs/004-clone.md)～[006](labs/006-isolation.md)。目标是两个目录、同一仓库、不同暂存区。 |
| 有 `main/` 和 `develop/`，想让 AI 参与 | [安装 Paseo](docs/getting-started/Paseo.md) → [连接 AI 服务](docs/getting-started/AI-Provider.md) → [007](labs/007-paseo.md)。第一条消息只查位置，不授权改文件。 |
| 想先独立走完一次 Git 交付 | 在 [008](labs/008-issue.md)～[013](labs/013-cleanup.md) 交付两份小文件。没有 AI 也可手做 Git 部分；没有实际接入的步骤留作待练。 |
| 已经能独立交付 | 在 [基础验收表](docs/field-guide/verification.md) 确认练习库和分支，再做 [014](labs/014-task-design.md)～[025](labs/025-retrospective.md)。先给每个文件指定一个作者，再谈并行。 |
| 只想理解为什么会互相覆盖 | [取得教材](docs/field-guide/materials.md)，在 [026](labs/026-solo.md)～[028](labs/028-isolated.md) 做对照。手工或脚本重放能验证 Git 行为，不能证明启动过多个 Agent。 |
| 已做过并行开发 | [029](labs/029-native-worktree.md) 比较建树方式；[030](labs/030-same-line.md)～[035](labs/035-lifecycle.md) 练冲突、接管和恢复；[036](labs/036-board.md)～[040](labs/040-planning.md) 排一周任务。 |
| 想学自动检查或独立结业 | 先确认有[完整教材和旧标签](docs/field-guide/materials.md)。[041](labs/041-local-checks.md)～[045](labs/045-deployment.md) 练发现故障和回退；[046](labs/046-contracts.md)～[050](labs/050-capstone.md) 从未改的应用出发，完成并交接键盘改造。 |

**不会写网页？** 先练 014～018 的任务拆分与目录核对，再对照[实际分工](cases/parallel-library.md)看懂谁交付什么。需要实现时可让有权限的 Agent 按[分工卡](prompts/parallel.md)协助；你仍要读差异、看测试结果。纸面推演不记作真实开发或并发实测。自定义角色和插件都不是前置条件。

## 每次换环境，先问“我在哪里？”

| 位置 | 辨认方法 | 允许做什么 |
|---|---|---|
| 教材网页或教材克隆 | 所有者 `gmfrankwork`，有 `labs/`、`scripts/`、`tools/` | 读课文、取范例和启动指定沙盒。不要直接改教材来做题。 |
| 个人练习库 | 你的账号下的 `book-flow-lab`；本地有平级的 `main/`、`develop/` | 建分支、写文件、提交和审核自己的 PR。外层 `book-flow-lab/` 只是装目录的容器。 |
| 一次性实验目录 | 本次命令刚创建，路径由它实际打印 | 只在课文指定的副本制造错误。临时克隆可能还有指向教材的 `origin`，不要推送。 |

> **别把示例编号当作自己的结果。** `#12`、`2a73af6` 等属于案例。第一次 PR 的编号、你自己的路径、分支和提交，以你的页面或终端为准。[查看三个环境的目录示例](docs/field-guide/materials.md)。

## 每课怎么做，第二天怎么接着学？

1. 先读第 1～4 节，确认目标、所需工具和起点。起点对不上，先回上一课找缺的成果。
2. 读第 5 节原理，独立做第 6 节。每次只做一步，检查输出再继续。第 7～8 节用来对照案例，不照搬账号、路径和提交号。
3. 出错就停。记下课号、步骤、操作位置、预期和脱敏后的实际结果，查第 9～10 节和 [FAQ](faq/README.md)。需要帮助再用第 12 节或[助教卡](prompts/learning-assistant.md)。
4. 按第 11 节逐项拿证据。先独立做第 13 节，再看第 14 节答案。最后读第 15～16 节，在[私人进度表](LEARNING_CHECKLIST.md)写下次起点。GitHub 不会替你保存对本页的勾选。

**续学示例**：上次停在 006，今天先对照笔记找到两棵树，分别核对分支与公共目录。如果只是忘记从哪个窗口进入，不要重新克隆。条件仍成立就继续 007；若只有一棵树，回 005 核对登记和路径，别直接再建一次。

[现在打开 001 →](labs/001-repository.md) · [按阶段浏览完整课表](labs/README.md)
