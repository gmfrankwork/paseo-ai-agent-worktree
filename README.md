# 用 Paseo 和 Git Worktree 并行开发｜多 AI Agent 实战

四个 AI Agent 同时开发一个应用，怎样让它们各自提交、互不混入对方的改动？这套教程从一次 GitHub Pull Request（PR）开始，带你为每个任务建立独立工作树，在 Paseo 中分配 Agent，再审核并集成四份代码。

**[从第 1 课开始](labs/001-repository.md)** · [全部 25 课](labs/README.md) · [直达并行篇](labs/014-task-design.md) · [离线手册与应用下载](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.2.0)

## 从哪里开始？

| 你现在会什么？ | 从哪里开始 | 做完能验证什么 |
|---|---|---|
| 第一次用 Git 和 GitHub | [准备环境](docs/field-guide/README.md) → 基础篇 LAB-001～013 | 用一个 PR 把两份书目文件交付到 `develop`，确认 `main` 未变。 |
| 会用分支，没用过 Worktree | [只克隆一次](labs/004-clone.md) → [验证隔离](labs/006-isolation.md) → [接入 Paseo](labs/007-paseo.md) | 两个目录共享 Git 对象，但各自暂存自己的文件。 |
| 已经能独立交付一个任务 | [任务拆分](labs/014-task-design.md) → 并行篇 LAB-014～025 | 六个角色从同一提交开始，四个功能能组合运行，审核记录对应明确版本。 |

> 请在自己的 `book-flow-lab` 练习库里操作。没有 Paseo 也能练习 Git 基础；要复现多 Agent 协作，需要能在 Paseo 启动独立会话。不会写前端代码也可以先练拆分、调度与审核。

## 一个 Agent 如何对应一棵工作树？

以图书管理为例：总控从 `develop` 建立 `feature/books` 分支和 `feature-books/` 工作树，在 Paseo 选择**已有 Worktree**，把 Agent B 放进这个工作区。B 的提交进入 [PR #21](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/21)，不需要等首页完成才开始写代码。

```mermaid
flowchart TD
    A["总控拆分 GitHub Issues"] --> B["从同一提交建立 6 棵 Git Worktree"]
    B --> C["Paseo 接入已有工作树，每个工作区启动一个 Agent"]
    C --> D["A～D 并行开发，分别提交 PR"]
    C --> E["E 独立审核"]
    C --> F["F 编写教程，单独提交 PR"]
    E -->|按提交号反馈| D
    D --> G["总控临时联调，核对审核版本"]
    G --> H["获准后合入 develop 并复测"]
    F --> H
    H --> I["发布 PR：develop → main"]
```

**Git Worktree 分开工作文件和暂存区，Paseo 管理工作区和会话。** 工作树并不限制 Agent 访问其他目录，也不隔离端口和浏览器数据。亲手验证：[建树](labs/017-batch-worktrees.md) → [接入](labs/018-existing-worktrees.md) → [启动](labs/019-parallel-start.md) → [检查隔离](labs/021-isolation-check.md)。

### 真实分工：六棵任务树，五份 PR

以下是 [v0.2.0 实验](cases/parallel-library.md)的本地平级目录。`main/` 和 `develop/` 分别用于总控和集成，不计入六棵任务树。远端任务分支已清理，仍可从 PR 查看交付记录。

| Paseo 工作区 / Agent | 本地工作树 | 任务分支 | 交付记录 |
|---|---|---|---|
| 04 · A 首页与公共模块 | `feature-home/` | `feature/home` | [#22](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/22) |
| 05 · B 图书管理 | `feature-books/` | `feature/books` | [#21](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/21) |
| 06 · C 读者管理 | `feature-readers/` | `feature/readers` | [#19](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/19) |
| 07 · D 借阅管理 | `feature-loans/` | `feature/loans` | [#20](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/20) |
| 08 · E 独立审核 | `review-library/` | `review/library` | [只读审核 #17](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17) |
| 09 · F 并行实验教程 | `docs-parallel-labs/` | `docs/parallel-labs` | [#23](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/23) |

<details>
<summary>展开对照：电脑上的工作树 vs. GitHub 仓库里的文件</summary>

```text
本地容器（仅列本轮相关工作树）       main/ 内的仓库内容（节选）
~/project/paseo-ai-agent-worktree/   main/
├── main/                            ├── README.md
├── develop/                         ├── AGENTS.md
├── feature-home/                    ├── apps/library-demo/
├── feature-books/                   ├── assets/images/
├── feature-readers/                 ├── cases/
├── feature-loans/                   ├── docs/field-guide/
├── review-library/                  ├── faq/
└── docs-parallel-labs/              ├── labs/
                                     └── prompts/
```

左侧每个目录检出一个分支；右侧展示一份集成后的内容。不要在仓库中创建左侧这些同名子目录。

</details>

## 运行四个 Agent 合作完成的「书屿」

[下载 v0.2.0 应用 ZIP](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v0.2.0/shuyu-v0.2.0.zip)，解压后在 `shuyu-v0.2.0/apps/library-demo/` 打开终端，按[运行说明](apps/library-demo/README.md)启动。试着借出一本书，再回首页检查计数。数据只保存在本机浏览器，请使用虚构资料。

![书屿首页实测截图：侧栏可进入图书、读者和借阅管理，首页展示统计与最近借阅](assets/images/library-demo/01-dashboard.png)

## 在仓库里找资料

这些是**每份仓库快照中的内容**，不同于上面的本地工作树。可对照[单任务练习目录](docs/field-guide/worktrees.md)理解两者的区别。

| 入口 | 用途 |
|---|---|
| [docs/](docs/README.md) · [field-guide/](docs/field-guide/README.md) | 准备环境、理解工作树、核对基础篇验收记录。 |
| [labs/](labs/README.md) | 按七个阶段查找每课操作与验收目标。 |
| [cases/](cases/README.md) | 对照真实 Issue、提交、审核与集成过程。 |
| [prompts/](prompts/README.md) · [AGENTS.md](AGENTS.md) | 选择角色提示词，核对授权和文件归属。 |
| [apps/](apps/README.md) · [library-demo/](apps/library-demo/README.md) | 启动静态应用，手工验证借还流程。 |
| [assets/](assets/README.md) | 查看教程配图的来源与用途。 |
| [faq/](faq/README.md) | 排查目录、暂存、同步和审核状态问题。 |

## 版本与贡献

[v0.1.0 基础篇](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.1.0) · [v0.2.0 并行篇与书屿](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.2.0) · [MIT License](LICENSE)

独立初学者从零复现仍待验证。遇到卡点，请在 [Issues](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues) 提供实验编号、步骤、预期和脱敏后的实际结果。贡献教程请看[编写规范](docs/WRITING_GUIDE.md)，从 `develop` 建任务树并向 `develop` 提 PR；合并和发布需人工批准。
