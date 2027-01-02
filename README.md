![多 AI Agent 协同开发实战](assets/images/start/team-cover.svg)

# 一个人的 AI 开发团队

**没用过 Git，也可以从这里开始。**

从保存第一份文件，到组织多个 AI 助手完成一个小应用。这套中文教程带你从自己操作开始，逐步学习分工与协作。

**[第一次学习，从这里开始 →](START_HERE.md)** · [查看完整课表](labs/README.md)

前 3 课只需浏览器和 GitHub 账号，不必先安装开发工具或购买 AI 服务。

## 最后能做出什么？

这是课程里的图书管理应用「书屿」。四个助手分别做首页、图书、读者和借阅功能，另外两个负责检查代码、记录过程。你负责分配任务、检查结果，决定哪些改动可以放到一起。

[![书屿界面与六个助手的分工标注](assets/images/library-demo/04-team.png)](assets/images/library-demo/04-team.png)

**借出一本书后，借阅页要有记录，图书页不能随意删除它，首页的数字也要对得上。** 学的就是怎样把这些分头完成的功能，变成能一起工作的应用。

[查看大图](assets/images/library-demo/04-team.png) · [查看运行说明](apps/library-demo/README.md) · [查看真实协作记录](cases/parallel-library.md)

演示使用虚构数据，数据只保存在本机浏览器。图片里的助手分工是教学标注，不是应用按钮。

## 你会怎样一步步学？

- **保存第一次修改**：在网页上改一份文件，找到修改记录。
- **完成一个小任务**：从提出需求，到检查和合并改动。
- **让多个助手分工**：安排各自的工作目录，说明谁负责什么。
- **检查结果、处理问题**：发现冲突，接手中断任务，验证功能能否一起运行。
- **独立完成一次交付**：留下操作与检查记录，让别人能够复查。

课程共有八篇、五十课，不用一次学完。[完整课表](labs/README.md)列出了学习顺序，以及每课做到什么才算完成。

<details>
<summary><strong>按课号直达：展开 50 课与逐课验收标准</strong></summary>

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

## 这些工具怎样配合？

![GitHub 管任务与审核，Paseo 组织助手，Worktree 分开工作目录，Git 保存版本](assets/images/start/tools.svg)

**现在不必记住这些工具，用到时课程会说明。** 独立目录不等于权限隔离，分头完成的功能仍需一起检查。

## 从这里开始，不用自己找路

**第一次学习：** 打开[学习指南](START_HERE.md)，按指引准备、记下进度，再进入第一课。每课都有操作步骤、结果检查和下一步。

**回来继续：** 对照自己的进度，从[完整课表](labs/README.md)进入对应课程。先确认上次成果还在，不必重新创建已有仓库。

后续实际运行助手，需要按课程要求接入[可用的 AI 服务](docs/getting-started/AI-Provider.md)；没有 AI 也能先做前面的网页与 Git 练习。

---

[准备工具](docs/getting-started/README.md) · [可选 AI 助教](prompts/learning-assistant.md) · [学习进度表](LEARNING_CHECKLIST.md) · [遇到问题](faq/README.md) · [离线资料](docs/field-guide/materials.md)

需要反馈？在 [Issues](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues) 写明课号、步骤和实际结果，先遮盖账号、私人路径等信息，不发送密码或密钥。[贡献说明](docs/WRITING_GUIDE.md) · [配图来源](assets/README.md)

作者：[frank](https://github.com/gmfrankwork)。代码、脚本及已按 MIT 授权的既有内容沿用 [MIT](LICENSE)；新增原创教材的 CC BY-NC-SA 4.0 适用范围及例外见[版权与转载说明](LICENSE-DOCS.md)。
