# Paseo AI Agent Worktree

**25 个实验，两条学习路线。** 先在自己的 GitHub 仓库完成一次单任务交付，再用「书屿」图书管理演示练习多人并行：怎样让四位开发者各写一部分，最后证明它们能一起工作？

**[并行篇从 LAB-014 开始 →](labs/014-task-design.md)**　·　[真实分工与证据](cases/parallel-library.md)　·　[运行演示的条件](apps/library-demo/README.md)

**[从第 1 课开始 →](labs/001-repository.md)**　·　[环境准备与完整手册](docs/field-guide/README.md)　·　[下载 v0.2.0 离线手册（25 课）](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v0.2.0/Git-Paseo-v0.2.0.html)

**想先体验「书屿」？** [下载静态应用 ZIP](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v0.2.0/shuyu-v0.2.0.zip)，解压后按[运行说明](apps/library-demo/README.md)启动本机静态服务器。无需安装前端依赖，只使用虚构数据。

**基础篇 LAB-001～013** 从建仓和分支开始，用 Git Worktree 隔离任务、在 Paseo 中分配工作，通过 Pull Request（PR，拉取请求）审核和集成。你将交付两份小文件：`docs/book.md` 定义书目字段，`examples/book.txt` 给出一条示例。最终它们应出现在练习库的 `develop`，而 `main` 不包含这次任务的修改。**这是开发流程练习，不是可运行的图书管理系统。**

**并行篇 LAB-014～025** 聚焦任务设计、六棵工作树、四个功能 PR 的独立审核和临时组合验证。可以只练调度；要自己实现页面，需基本的 HTML、CSS 和 JavaScript 知识。四个功能 PR 和教程 PR 已合入 `develop`，正式集成版本也已通过 Chrome 回归，详见[版本与测试证据](cases/parallel-library.md)。独立初学者复现仍待验证。

## 从哪里开始？

| 你的情况 | 建议入口 |
|---|---|
| 第一次使用 GitHub 和 Git | 先看[环境准备](docs/field-guide/README.md)，再按下表从 LAB-001 顺序做。准备 GitHub 账号、浏览器和 Git 2.31+，终端示例使用 macOS。 |
| 已有 `main` 和 `develop`，想了解 Worktree | 先看[为什么只克隆一次](docs/field-guide/worktrees.md)。只有远端分支时从 [LAB-004](labs/004-clone.md) 开始；已有两棵工作树则直接做 [LAB-006 的只读检查](labs/006-isolation.md)。 |
| 想把现有工作树接入 Paseo | 从 [LAB-007](labs/007-paseo.md) 开始，先核对启动目录和分支，再使用[分阶段 AI 提示词](prompts/handbook.md)。 |
| 已经会交付单个任务 | 先做 [LAB-014 任务设计](labs/014-task-design.md)，核对[共享契约](AGENTS.md)，再看[并行提示词](prompts/parallel.md)。 |
| 想先看一次真实交付 | 阅读 [Issue #3 到 PR #4 的完整复盘](cases/issue-3.md)，再从 [LAB-008](labs/008-issue.md) 动手。案例中的提交号不是你的练习答案。 |

> [!IMPORTANT]
> 新手请使用自己的独立练习库 `book-flow-lab`，不要在本仓库或已有业务仓库里照做写入和清理步骤。没有 Paseo 或 AI 也可以用终端完成 Git 主线；跳过的界面操作不计为已验证。

## 仓库里的文件夹分别放什么？

第一次学习先看 `docs/field-guide/` 选路线，再到 `labs/` 动手。其他目录按需查阅，不必按 GitHub 的文件夹排列顺序阅读。

| 目录 | 什么时候用 | 推荐先看 |
|---|---|---|
| [`docs/`](docs/) | 找教程总目录或了解如何编写教程。这里既有读者手册，也有给作者的规范。 | [教程编写规范](docs/WRITING_GUIDE.md)（供作者使用） |
| [`docs/field-guide/`](docs/field-guide/) | 开始前准备环境、理解目录设计，学完后按验收表自测。 | [学习路线与环境准备](docs/field-guide/README.md) |
| [`labs/`](labs/) | 跟着 25 篇编号实验逐步操作、核对结果和做练习。`LAB_TEMPLATE.md` 是写新实验用的模板，不是第 1 课。 | [LAB-001 创建练习库](labs/001-repository.md) |
| [`cases/`](cases/) | 对照真实项目的提交、审核与合并记录，理解实验结果为什么会变化。 | [Issue #3 交付复盘](cases/issue-3.md) |
| [`prompts/`](prompts/) | 需要 AI 协助检查、开发或审核时，按阶段选择提示词并替换占位符。 | [分阶段授权提示词](prompts/handbook.md) |
| [`apps/library-demo/`](apps/library-demo/) | 检查演示是否齐备、如何启动和手工验收。 | [书屿运行说明](apps/library-demo/README.md) |
| [`AGENTS.md`](AGENTS.md) | 核对通用协作规则和本次开发约定。 | [文件归属与接口](AGENTS.md) |
| [`faq/`](faq/) | 命令报错、分支状态或界面与预期不同时，按现象查原因和恢复方法。 | [常见问题与排错](faq/field-guide.md) |

注意区分：上表是**同一份仓库里的内容目录**。第三阶段出现的 `main/`、`develop/` 和 `docs-book/` 是你在电脑上创建的**平级工作树**，不是要在本仓库里寻找或新建的子文件夹。

## 学习路线：按顺序点开每一课

每篇实验末尾都有独立练习、参考答案和下一课链接。中途暂停时，记下最后通过的验收结果；回来后从下一行继续，不用重新建仓。

### 第一阶段｜在 GitHub 上完成第一次合并

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-001 · 创建练习仓库](labs/001-repository.md) | `main` 上有 README，能打开初始提交。 |
| [LAB-002 · 创建 develop 并制造差异](labs/002-branches.md) | 两个分支从同一点出发，后来新增的说明只在 `main` 可见。 |
| [LAB-003 · 创建第一个 PR](labs/003-first-pr.md) | 以 `develop` 为接收方合并 `main` 的说明。两边 README 相同，最新提交号可以不同。 |

### 第二阶段｜在电脑上同时打开两个分支

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-004 · 克隆一次，读懂 origin](labs/004-clone.md) | 能区分 GitHub 分支、本地分支和本地记录的 `origin/develop`。 |
| [LAB-005 · 创建平级工作树](labs/005-add-worktree.md) | `main/` 与 `develop/` 并排存在，各自检出对应分支。 |
| [LAB-006 · 验证共享与隔离](labs/006-isolation.md) | 两个工作树的 Git 公共目录相同，暂存区路径不同。 |

### 第三阶段｜接入 Paseo，把需求变成任务

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-007 · 接入已有 Worktree](labs/007-paseo.md) | 分别打开总控和集成工作区，实际启动路径、分支与预期一致。 |
| [LAB-008 · 拆分父子 Issue，创建任务树](labs/008-issue.md) | 子任务出现在父任务下；`docs/book` 从 `develop` 起步，工作目录为 `docs-book/`。 |

此时你的**练习目录**应当是这样。目录名和分支名不必相同：

```text
~/project/book-flow-lab/        ← 外层容器，不是 Git 仓库
├── main/                      ← main：主工作树
├── develop/                   ← develop：集成工作树
└── docs-book/                 ← docs/book：在这里编写两份书目文件
```

### 第四阶段｜提交书目说明，发起并完成审核

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-009 · 分两次暂存文件](labs/009-index.md) | 能指出工作目录、暂存区和上次提交分别包含哪个版本；集成工作树仍然干净。 |
| [LAB-010 · 核对身份、提交并推送](labs/010-publish.md) | 提交不暴露私人邮箱；本地任务分支、上游引用与 GitHub 的提交号一致。 |
| [LAB-011 · 创建 PR、逐行审核并合并](labs/011-review.md) | 方向是 `docs/book → develop`；审核意见已发布，不再是 `Pending`，PR 显示 `Merged`。 |

### 第五阶段｜同步、验收与安全收尾

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-012 · 获取更新并快进本地 develop](labs/012-sync.md) | 能解释为什么 Fetch 后文件可能还没出现；同步后两侧独有提交数为 `0 0`，两份文件都在。 |
| [LAB-013 · 关闭子任务，检查清理范围](labs/013-cleanup.md) | 父任务进度更新，成果仍在 `develop`。能区分远端分支、本地分支、工作树和 Paseo 工作区；删除操作可跳过。 |

**学完怎么验收？** 打开[独立复现记录表](docs/field-guide/verification.md)，用自己的提交号、路径和差异记录逐项核对。若结果不符，先查 [FAQ 与恢复方法](faq/field-guide.md)，不要靠强制覆盖继续。

### 第六阶段｜把一个需求拆成六份职责

从你自己的 `develop` 已同步、`main/` 与 `develop/` 平级的状态开始。LAB-013 是基础篇终点；不需要恢复已经清理的书目任务树。以下用自己的新任务号和基线，不照抄案例编号。

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-014 · 设计并行任务](labs/014-task-design.md) | 13 个源码文件各有唯一作者，跨页用例有验收人。 |
| [LAB-015 · 建立父子 Issue](labs/015-sub-issues.md) | 从六个子项都能回到同一个父任务。 |
| [LAB-016 · 固定 AGENTS.md 与契约](labs/016-contract.md) | 各角色收到同一版本，能解释失败时谁负责不保存。 |
| [LAB-017 · 批量创建工作树](labs/017-batch-worktrees.md) | 六个任务分支的完整起始提交一致。 |
| [LAB-018 · 接入已有路径](labs/018-existing-worktrees.md) | Paseo 启动目录各不相同，Git 登记没有重复增加。 |

### 第七阶段｜并行开发、独立审核与临时联调

| 实验与操作手册 | 做完后，检查什么？ |
|---|---|
| [LAB-019 · 分轮启动](labs/019-parallel-start.md) | 先核对回执，再逐人放行。 |
| [LAB-020 · 监控状态](labs/020-monitoring.md) | 每项阻塞都有证据和下一位负责人。 |
| [LAB-021 · 验证隔离](labs/021-isolation-check.md) | 文件、暂存区、浏览器数据分别核对。 |
| [LAB-022 · 独立 PR](labs/022-independent-pr.md) | 每个功能只提交自己的文件，目标为 `develop`。 |
| [LAB-023 · AI 只读审核](labs/023-ai-review.md) | 问题可定位到确切提交和代码行。 |
| [LAB-024 · 临时集成测试](labs/024-integration.md) | 不合并分支也能检查同一组合的借还闭环。 |
| [LAB-025 · 证据复盘](labs/025-retrospective.md) | 区分已测版本、当前候选和实际合并结果。 |

## 遇到具体问题时，查哪份文档？

| 问题 | 对应资料 |
|---|---|
| 为什么不再克隆一次？工作树应该放在哪？ | [目录设计与 Worktree 原理](docs/field-guide/worktrees.md) |
| 没手动 Fetch 却显示落后两个提交，怎么查？ | [实际项目的三次同步快照](cases/issue-3.md) |
| 如何让 AI 先只读检查，再开发、审核或提交 PR？ | [按授权阶段复制提示词](prompts/handbook.md) |
| `gone`、`Pending` 或工作区选错了怎么办？ | [按现象查找解决方法](faq/field-guide.md) |
| 想写一篇新教程或贡献实验？ | [教程编写规范](docs/WRITING_GUIDE.md) · [实验手册模板](labs/LAB_TEMPLATE.md) |

## 已发布内容与后续计划

[**v0.2.0 发布说明**](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.2.0) · [并行实验起点](labs/014-task-design.md) · [应用运行说明](apps/library-demo/README.md)

[**v0.1.0 发布说明**](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.1.0) · [固定版本的课程目录](https://github.com/gmfrankwork/paseo-ai-agent-worktree/blob/v0.1.0/docs/field-guide/README.md)

v0.1.0 离线手册对应基础篇，不包含本页新增的并行篇。并行实践的实际分支和验证状态见[父任务 #12 案例](cases/parallel-library.md)。后续方向包括实机截图、独立读者复现、GitHub Projects、Milestone、自动化测试与部署。下方保留早期构想，**不是本次分工或运行要求**。

<details>
<summary>展开早期规划（历史方案，勿据此创建本轮分支）</summary>

### 计划中的业务模块

| 任务分支 | 负责人角色 | 计划交付 |
|---|---|---|
| `feature/init` | 架构负责人 | 基础工程、公共样式与导航 |
| `feature/book` | 图书开发者 | 图书列表、新增、删除与查询 |
| `feature/reader` | 读者开发者 | 读者列表、新增、删除与查询 |
| `feature/borrow` | 借阅开发者 | 借书、还书与借阅记录 |
| `feature/integration` | 集成开发者 | 首页统计、模块联调与回归测试 |

计划以 HTML、CSS 和 JavaScript 构建页面，用 Node.js 运行自动化测试，使用 GitHub Actions 和 GitHub Pages 完成持续集成与发布。项目总控负责需求、拆分和依赖，独立审核者检查变更与测试证据。

```mermaid
flowchart TD
    A[基础工程] --> B[图书管理]
    A --> C[读者管理]
    B --> D[借阅管理]
    C --> D
    D --> E[系统集成与测试]
    E --> F[发布审核]
```

</details>

## 参与贡献

欢迎通过 [Issues](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues) 反馈首个无法继续的实验编号、步骤、预期与实际结果。请先移除个人路径、邮箱和凭据。

本项目的任务分支从 `develop` 创建，使用独立工作树，完成后向 `develop` 提交 PR。AI 只修改授权范围内的文件，不直接推送 `main` 或 `develop`。合并和发布须经人工确认；正式发布通过 `develop → main` 的 PR 进行。

[MIT License](LICENSE)
