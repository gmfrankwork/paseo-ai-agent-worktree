![多 AI Agent 协同开发实战](assets/images/start/team-cover.svg)

# 一个人的 AI 开发团队

你让一个 AI 助手做图书管理，另一个做借阅功能。它们都说做完了。**这时借出一本书，图书页还能把它删掉吗？**

这套中文实战教程从改一句话开始。你会学着把一款应用拆成几个任务，交给不同的 AI 助手（Agent），再亲手检查它们的成果能否一起工作。

**[从零开始 →](START_HERE.md)**　·　[全部 50 课](labs/README.md)　·　[实战复盘](cases/parallel-library.md)

前 3 课只需浏览器和 GitHub 账号。不用写代码、安装 Git 或购买 AI 服务。

## 1. 什么时候需要多个助手？

做一个小功能，让一个助手从头做到尾就好。要同时做图书、读者和借阅三个页面，可以先约定大家如何识别同一本书、同一位读者，再分头开发。

![同样三个页面：一个助手依次完成图书、读者和借阅；三个助手可以各负责一页。](assets/images/start/solo-team.svg)

**你来定规则：未归还的书不能删。** 借阅助手负责记录谁借走了哪本书，图书助手在删除前查这份记录。这样，两个助手都知道自己该做什么。

## 2. 怎样分开各自的改动？

想象两个人共用一个待寄的包裹。你刚放进去一本书，同事放入一张读者卡，寄走时两件东西就一起走了。代码也会这样：在[一次对照实验](cases/agent-modes.md)中，两个助手没动过同一个文件，却把两份改动一起提交了。

![GitHub 分任务和审核，Paseo 安排助手，Git Worktree 为图书和借阅各分配一个目录，Git 在同一仓库记录版本。](assets/images/start/tools.svg)

| 工具 | 用它来做什么？ |
|---|---|
| GitHub | 写下“未归还的书不能删”，审核改动后决定是否合并。 |
| Paseo | 给图书和借阅助手安排工作区，查看各自的进度。 |
| Git Worktree（工作树） | 给两个任务各分一个目录，分开存放准备提交的改动。 |
| Git | 每次提交保存一个版本，方便比较改动、找回旧版。 |

分开目录不等于限制访问权限，也不能保证功能合起来就能用。最后还得一起测。

## 3. 六个助手做出了什么？

这是图书管理应用「书屿」。四个助手各做一个页面，另外两个分别审核代码、记录协作过程。借出一本书后，除了去图书页试试能不能删除，你还会去哪里检查？

![书屿实测截图与分工标注：A 首页与公共模块、B 图书、C 读者、D 借阅、E 独立审核、F 记录协作。](assets/images/library-demo/04-team.png)

<details>
<summary><strong>展开看 22 秒实测：借一本书，检查四个页面</strong></summary>

在借阅页把书借给小周。到图书页确认这本书不能删除，到读者页核对她名下的书，再看首页的借阅数。归还后，「借阅中」从 5 本回到 4 本，「累计借阅」仍是 8 次。

![书屿实测：借出、核对首页和图书及读者状态、归还，再次检查首页统计。](assets/images/library-demo/02-borrow-return.gif)

[静态数字对照](assets/images/library-demo/03-loan-counts.svg) · [下载书屿 ZIP](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.5/shuyu-v1.0.5.zip) · [本机运行说明](apps/library-demo/README.md) · [配图来源](assets/README.md)

演示使用虚构数据，数据只保存在本机浏览器。自己试时也请使用虚构资料。

</details>

[看任务怎么拆](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/12) · [看审核发现的问题](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17) · [看开发者怎么修](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/20)

## 4. 今天从哪里开始？

**第一次用 GitHub？** 先[检查邮箱隐私](docs/getting-started/GitHub.md)，再按[第 1 课](labs/001-repository.md)建一个自己的私有练习仓库，用来保存文件和修改记录。看到 `README.md`，能打开第一次提交，今天就可以停在这里。

不用一次学完 50 课。先选一个目标：

| 学习路线 | 做完后，你能…… |
|---|---|
| [01～03 · 第一次合并](START_HERE.md) | 在网页上改一句话，把它合并到另一个分支。 |
| [04～06 · 分开目录](labs/004-clone.md) | 同时打开两个分支，验证各自的改动互不混入。 |
| [07～13 · 接入 Paseo](labs/007-paseo.md) | 核对助手的工作位置，完成一个小任务的提交和审核。 |
| [14～25 · 多助手协作](labs/014-task-design.md) | 分配六个角色，合起来验证一次借还。 |
| [26～45 · 处理意外](labs/026-solo.md) | 解决冲突、接手中断的任务、安排进度并练习回退。 |
| [46～50 · 独立交付](labs/046-contracts.md) | 带队为书屿增加键盘跳转功能，交给别人复测。 |

第 4 课再装 Git，第 7 课再接入 Paseo。没有 AI 也能手做 Git 练习、用纸笔拆任务。实际启动助手需要[可用的 AI 服务](docs/getting-started/AI-Provider.md)。已有基础可以跳读，动手前先核对每课第 3～4 节的起点。

<details>
<summary><strong>按课号直达：展开 50 课与逐课验收标准</strong></summary>

第 26 课起，按每课要求[区分个人练习库、教材和实验目录](docs/field-guide/materials.md)。最后三课共用一份现场，按[第 48 课的顺序](labs/048-parallel.md)操作，不重复建库。

| 实验 | 做完后检查什么？ |
|---|---|
| [LAB-001 · 创建练习仓库](labs/001-repository.md) | `main` 上有 README，能打开初始提交。 |
| [LAB-002 · 创建 develop 并制造差异](labs/002-branches.md) | 两个分支从同一点出发，后来新增的说明只在 `main` 可见。 |
| [LAB-003 · 创建第一个 PR](labs/003-first-pr.md) | 以 `develop` 为接收方合并 `main` 的说明。两边 README 相同，最新提交号可以不同。 |
| [LAB-004 · 克隆一次，读懂 origin](labs/004-clone.md) | 能区分 GitHub 分支、本地分支和本地记录的 `origin/develop`。 |
| [LAB-005 · 创建平级工作树](labs/005-add-worktree.md) | `main/` 与 `develop/` 并排存在，各自检出对应分支。 |
| [LAB-006 · 验证共享与隔离](labs/006-isolation.md) | 两个工作树的 Git 公共目录相同，暂存区路径不同。 |
| [LAB-007 · 接入已有 Worktree](labs/007-paseo.md) | 分别打开总控和集成工作区，实际启动路径、分支与预期一致。 |
| [LAB-008 · 拆分父子 Issue，创建任务树](labs/008-issue.md) | 子任务出现在父任务下；`docs/book` 从 `develop` 起步，工作目录为 `docs-book/`。 |
| [LAB-009 · 分两次暂存文件](labs/009-index.md) | 能指出工作目录、暂存区和上次提交分别包含哪个版本；集成工作树仍然干净。 |
| [LAB-010 · 核对身份、提交并推送](labs/010-publish.md) | 提交不暴露私人邮箱；本地任务分支、上游引用与 GitHub 的提交号一致。 |
| [LAB-011 · 创建 PR、逐行审核并合并](labs/011-review.md) | 方向是 `docs/book → develop`；审核意见已发布，不再是 `Pending`，PR 显示 `Merged`。 |
| [LAB-012 · 获取更新并快进本地 develop](labs/012-sync.md) | 能解释为什么 Fetch 后文件可能还没出现；同步后两侧独有提交数为 `0 0`，两份文件都在。 |
| [LAB-013 · 关闭子任务，检查清理范围](labs/013-cleanup.md) | 父任务进度更新，成果仍在 `develop`。能区分远端分支、本地分支、工作树和 Paseo 工作区；删除操作可跳过。 |
| [LAB-014 · 设计并行任务](labs/014-task-design.md) | 13 个源码文件各有唯一作者，跨页用例有验收人。 |
| [LAB-015 · 建立父子 Issue](labs/015-sub-issues.md) | 从六个子项都能回到同一个父任务。 |
| [LAB-016 · 固定 AGENTS.md 与契约](labs/016-contract.md) | 各角色收到同一版本，能解释失败时谁负责不保存。 |
| [LAB-017 · 批量创建工作树](labs/017-batch-worktrees.md) | 六个任务分支的完整起始提交一致。 |
| [LAB-018 · 接入已有路径](labs/018-existing-worktrees.md) | Paseo 启动目录各不相同，Git 登记没有重复增加。 |
| [LAB-019 · 分轮启动](labs/019-parallel-start.md) | 先核对每个 Agent 的路径、分支和起点，再按职责放行。 |
| [LAB-020 · 监控状态](labs/020-monitoring.md) | 每项阻塞都有证据和下一位负责人。 |
| [LAB-021 · 验证隔离](labs/021-isolation-check.md) | 文件、暂存区、浏览器数据分别核对。 |
| [LAB-022 · 独立 PR](labs/022-independent-pr.md) | 每个功能只提交自己的文件，目标为 `develop`。 |
| [LAB-023 · AI 只读审核](labs/023-ai-review.md) | 问题可定位到确切提交和代码行。 |
| [LAB-024 · 临时集成测试](labs/024-integration.md) | 不合并分支也能检查同一组合的借还闭环。 |
| [LAB-025 · 证据复盘](labs/025-retrospective.md) | 区分已测版本、当前候选和实际合并结果。 |
| [LAB-026 · 单 Agent 顺序交付](labs/026-solo.md) | 三次提交各只有一个目标文件。 |
| [LAB-027 · 三个 Agent 共享目录](labs/027-shared.md) | 能区分暂存内容混入提交与未暂存文字被覆盖。 |
| [LAB-028 · 三棵独立工作树](labs/028-isolated.md) | 核对三个 Index、各自的父提交及集成后的文件树。 |
| [LAB-029 · Paseo 原生建树与接入已有目录](labs/029-native-worktree.md) | 能按 Git 清单说明哪一步新增了工作树。 |
| [LAB-030 · 两棵工作树改同一行](labs/030-same-line.md) | 能从共同起点指出两方各改了什么，解释为何工作目录仍然干净。 |
| [LAB-031 · 退出冲突并重新合并](labs/031-resolve.md) | 能识别三阶段内容，退出后核实原状态，重试并保留两个需求。 |
| [LAB-032 · 验证上下游依赖](labs/032-dependency.md) | 能复现语法通过却缺少模块，并用边界值检查组合。 |
| [LAB-033 · 对照两种集成顺序](labs/033-order.md) | 能区分中间可用性、最后快照和提交历史。 |
| [LAB-034 · Agent 中断与接管](labs/034-handoff.md) | 能从文件、暂存区、提交、远端分支和 PR 判断下一步，避免重复交付。 |
| [LAB-035 · 工作区归档与工作树恢复](labs/035-lifecycle.md) | 能分别核实目录、工作树登记和分支，用保留的提交重建工作树。 |
| [LAB-036 · 没有 Projects 也能做看板](labs/036-board.md) | 用相同筛选条件复原任务列表，标明哪些状态不是自动更新的。 |
| [LAB-037 · 任务分诊](labs/037-triage.md) | 用类型、标签、负责人和优先级分别回答四个问题。 |
| [LAB-038 · 里程碑和进度分母](labs/038-milestone.md) | 解释为什么七个子任务可能对应八个里程碑条目。 |
| [LAB-039 · 父子任务与阻塞关系](labs/039-dependencies.md) | 指出谁等谁，用两种方式检查依赖方向。 |
| [LAB-040 · 有并发上限的周计划](labs/040-planning.md) | 在两个位置的限制下补位，并写出能复算的周报。 |
| [LAB-041 · 本地质量检查](labs/041-local-checks.md) | 在练习副本看到检查通过、拒绝反例、修复后通过。 |
| [LAB-042 · 最小权限的 GitHub Actions](labs/042-actions.md) | 能解释哪次提交触发了检查，工作流能读写什么。 |
| [LAB-043 · 定位 PR 检查失败](labs/043-checks.md) | 把日志对应到文件和版本，修复后查新一轮检查。 |
| [LAB-044 · 从提交导出书屿](labs/044-preview.md) | 只从固定提交导出站点，证明预览不包含草稿。 |
| [LAB-045 · 部署前先练回退](labs/045-deployment.md) | 识别漏件，恢复旧版本并区分本机预览与真实部署。 |
| [LAB-046 · 写清任务契约](labs/046-contracts.md) | 列出每个文件的唯一写入者、交付接口和停手条件。 |
| [LAB-047 · 只读排班](labs/047-dispatch.md) | 手排后运行调度器，区分就绪、入选与实际启动。 |
| [LAB-048 · 并行派工与交接](labs/048-parallel.md) | 核实两棵工作树及各自负责人，交接时不重复写入。 |
| [LAB-049 · 审核与放行](labs/049-gates.md) | 逐页验证键盘焦点，写明拒收原因与复测版本。 |
| [LAB-050 · 结业项目与评分](labs/050-capstone.md) | 交出可复现的交接单，满足三项必过条件且至少得 80 分。 |

</details>

## 5. 学习资源

[环境准备](docs/getting-started/README.md) · [AI 助教](prompts/learning-assistant.md) · [进度表](LEARNING_CHECKLIST.md) · [角色分工卡](prompts/parallel.md) · [常见问题](faq/README.md) · [离线下载 · v1.0.5](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.5)

只读课文选 HTML，查看源码选教材 ZIP，需要历史版本做结业练习时选练习库 Bundle。[查看获取与校验方法](docs/field-guide/materials.md)

遇到卡点？在 [Issues](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues) 写明课号、步骤、预期和脱敏后的实际结果。贡献教程请看[编写规范](docs/WRITING_GUIDE.md)，向 `develop` 提交合并请求。

作者：[frank](https://github.com/gmfrankwork) · 代码、脚本及已按 MIT 授权的既有内容沿用 [MIT](LICENSE)。新增原创教材的 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 适用范围及例外见[版权与转载说明](LICENSE-DOCS.md)。
