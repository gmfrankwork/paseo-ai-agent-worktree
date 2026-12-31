# ![多 AI Agent 协同开发实战｜Git × Git Worktree × Paseo × GitHub](assets/images/start/cover.png)

<img src="assets/images/start/scale.png" width="186" align="middle" alt="8 篇 · 13 阶段 · 50 课"> [**v1.0.4**](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.4)

　　**从自己改一行 README，到带领多个 AI Agent 一起交付功能。** 四个 Agent 同时开发，怎样避免互相覆盖？四份代码各自通过检查，合在一起就一定能跑吗？ [作者：frank](LICENSE-DOCS.md)

### 第一次来？从这里开始

　　**前 3 课只需浏览器和 GitHub 账号。** 在自己的仓库里练习，建库前先[检查邮箱隐私](docs/getting-started/GitHub.md)。不用先安装 Git、Paseo 或购买 AI 服务。

[<img src="assets/images/start/guide.png" width="266" alt="新手指南：第一次来，先读这里">](START_HERE.md) [<img src="assets/images/start/lab.png" width="266" alt="进入第 1 课：创建自己的练习仓库">](labs/001-repository.md) [<img src="assets/images/start/catalog.png" width="266" alt="完整课表：按上次进度继续学习">](labs/README.md)

[<img src="assets/images/start/tutor.png" width="120" alt="AI 助教（可选）">](prompts/learning-assistant.md) [<img src="assets/images/start/notes.png" width="120" alt="学习进度表">](LEARNING_CHECKLIST.md) [<img src="assets/images/start/setup.png" width="120" alt="环境准备">](docs/getting-started/README.md) [<img src="assets/images/start/download.png" width="120" alt="离线下载">](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/latest)

　　**建议顺序：** [新手指南](START_HERE.md) → [AI 助教](prompts/learning-assistant.md)（可选）→ [进度表](LEARNING_CHECKLIST.md) → [环境准备](docs/getting-started/README.md) → [第 1 课](labs/001-repository.md) → [完整课表](labs/README.md)。需要断网学习？[下载离线教材](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/latest)。

## 一、一个人怎样带好一支 AI 开发团队？

　　你负责定目标、查结果、决定是否合并。以图书管理应用「书屿」为例：在 GitHub 拆出四个任务，用 Git Worktree 给每个任务独立的目录和暂存区，再在 Paseo 里分派给不同的 Agent。请另一位 Agent 审核后，把四份改动放到一起，亲手试一遍借书和还书。

![协作示意：拆分任务，四个 Agent 分别在独立工作树开发，提交后独立审核、组合测试，由人决定是否发布](assets/images/collaboration/overview.png)

　　图中的 PR 是合并请求：每位开发者把自己的改动单独交给别人检查。想核实真实分工？看[六棵工作树的交付记录](cases/parallel-library.md)。

## 二、第一次来，按这六步开始

<img src="assets/images/start/steps-1.png" width="396" alt="第 1～3 步：读新手指南、选用 AI 助教、复制进度表"> <img src="assets/images/start/steps-2.png" width="396" alt="第 4～6 步：准备环境、做第 1 课、跟完整课表练习">

　　**今天的目标：让你写的一句话，从 `main` 进入 `develop`。** 不用先下载教材，跟着下面的步骤在自己的练习库里完成第一次合并。

1. **[读新手指南](START_HERE.md)**。打开两个标签页，一个读教材，一个操作自己的 GitHub 仓库。
2. **[请 AI 陪练](prompts/learning-assistant.md)**（可选）。把助教卡复制到你自己的 AI 会话。想自己练，直接到下一步。
3. **[复制进度表](LEARNING_CHECKLIST.md)**。保存到仓库外的私人笔记里，记下今天从哪一课开始。
4. **[准备环境](docs/getting-started/README.md)**。先准备 [GitHub 账号](docs/getting-started/GitHub.md)。第 4 课再装 Git，第 7 课再接入 Paseo。
5. **[做第 1 课](labs/001-repository.md)**。先到 GitHub 头像 → `Settings → Emails` [核对邮箱隐私](docs/getting-started/GitHub.md)，再创建自己的 `book-flow-lab`，建议选 `Private` 并开启 README。初始化 README 就会产生第一次提交。
6. **[跟课表练习](labs/README.md)**。[第 2 课](labs/002-branches.md)先建 `develop`，再回到 `main` 改一句话。[第 3 课](labs/003-first-pr.md)用 Pull Request（PR，合并请求）把这句话合入 `develop`。

　　**只有几分钟？[先做第 1 课 →](labs/001-repository.md)** 建库前别跳过邮箱隐私检查。看到 `main`、`README.md`，记下第一次提交的短编号，就可以停在这里。

　　**回来继续？** 打开自己的进度笔记，按课号进入[课表](labs/README.md)。例如上次停在第 3 课，先查 PR：已显示 `Merged` 且两个分支都有那句话，就从[第 4 课](labs/004-clone.md)开始，不要再建一个 PR。

## 三、选一种学习方式

### 让 AI 陪练（推荐给初学者）

1. 在你常用的 AI 工具里新建一个学习会话，选只读模式或关闭工具执行权限。
2. 复制[助教卡](prompts/learning-assistant.md)中的整段提示词，填好末尾的课号、环境、上次成果和当前问题。如果 AI 读不到教材，就把当前课的相关段落贴给它。
3. **你来操作，AI 帮你解释和核对结果。** 试着问：“我在第 2 课，两个分支都看见了新句子。先告诉我去哪里查原因，不要替我修改。”只提供脱敏结果，不发送密码、令牌或私人资料。

### 自己读、自己做

　　每课有 16 节，不必从头读到答案才动手。先看第 1～5 节，确认目标、起点和原理，再按第 6 节操作。卡住就查第 9～10 节或 [FAQ](faq/README.md)。

　　**做完实验 → 按第 11 节核对证据 → 先做第 13 节独立练习 → 再看第 14 节答案 → 记录下次第一步。** 两种学法都用这套过关标准。没有实际操作的部分，写明“只读”或“模拟”，留到有条件时补做。

<details>
<summary><strong>已经有基础？按手上的成果选择起点</strong></summary>

| 你现在能确认什么？ | 下一步 |
|---|---|
| GitHub 上已有 `main` 和 `develop`，还没克隆 | [准备本机 Git](docs/getting-started/Git.md)，从 [第 4 课](labs/004-clone.md) 开始。 |
| 电脑上已有两棵工作树，不确定是否共享仓库 | 先做 [第 6 课的只读检查](labs/006-isolation.md)，再用 [第 7 课](labs/007-paseo.md) 接入 Paseo。 |
| 已经能独立提交并合并任务，`develop` 已同步 | 从 [第 14 课](labs/014-task-design.md) 开始，先把一次借还拆成六份职责，不急着启动 Agent。 |
| 只想先看看四个 Agent 做出了什么 | [看书屿运行说明](apps/library-demo/README.md)，或读[六棵工作树的真实交付记录](cases/parallel-library.md)。 |
| 在 026 或 041 找不到实验脚本 | [获取带历史的教材副本](docs/field-guide/materials.md)，不要重做第 4 课。 |
| 已完成前 35 课 | 从 [第 36 课](labs/036-board.md) 管理依赖，或从 [第 41 课](labs/041-local-checks.md) 做自动检查。 |
| 准备独立带队 | 看[结业任务](labs/050-capstone.md)，再按[实测案例](cases/graduation.md)核对证据。 |

</details>

## 四、学完这八篇，你能做什么？

| 篇章与起点 | 用自己的成果检查是否学会 |
|---|---|
| [基础 · 001～013](labs/001-repository.md) | 从一条需求出发，提交两份书目文件，审核、合并并同步到本机。 |
| [并行 · 014～025](labs/014-task-design.md) | 给六个角色分工，分别审核四份开发 PR，把四个页面放在一起验证借还。 |
| [对照 · 026～029](labs/026-solo.md) | 找出一次提交为什么会带上别人的文件，证明独立工作树隔离了什么。 |
| [集成 · 030～033](labs/030-same-line.md) | 解决同一行冲突，找出能合并却不能运行的原因。 |
| [接管 · 034～035](labs/034-handoff.md) | 从现场判断前任做到了哪一步，验证恢复后的文件和提交。 |
| [管理 · 036～040](labs/036-board.md) | 列出任务依赖，排出只有两个执行名额时的一周计划。 |
| [验证 · 041～045](labs/041-local-checks.md) | 用反例检查自动化是否有效，在本机预览并练习回退。 |
| [结业 · 046～050](labs/046-contracts.md) | 交付键盘跳转功能，留下别人能照着复测的交接单。 |

### 看看四个 Agent 合作完成的「书屿」

　　「书屿」是练习协作的图书管理小应用。四个 Agent 分别开发首页、图书、读者和借阅。你可以先试一个跨页面的动作：借出一本书，回首页检查计数，再归还并查看记录。

![书屿首页实测截图：侧栏可进入图书、读者和借阅管理，首页展示统计与最近借阅](assets/images/library-demo/01-dashboard.png)

　　[下载 v1.0.4 书屿 ZIP](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.4/shuyu-v1.0.4.zip)，解压后在 `shuyu-v1.0.4/apps/library-demo/` 打开终端，按[运行说明](apps/library-demo/README.md)启动。数据只保存在本机浏览器，请使用虚构资料。也可以先读[真实交付记录](cases/parallel-library.md)，不用运行应用。

## 五、为什么每个任务要有自己的工作树？

　　假设图书 Agent 已经暂存了新页面，借阅 Agent 此时执行提交。如果两者共用同一棵工作树，提交就可能连图书页面一起带走，即使它们从没改过同一个文件。

| 开发方式 | 适合什么情况 | 你要留意什么 |
|---|---|---|
| 一个 Agent 顺序做 | 先走通一个小任务 | 下一项要等前一项做完。 |
| 多个 Agent 共用一个目录 | 共同阅读，由一方写入 | 工作文件和 Git 暂存区都共享，需要协调写入和提交。 |
| 每个任务一棵 Worktree | 多个功能同时开发、分别审核 | 工作文件和暂存区分开了，接口仍需事先约定，合并前还要联调。 |

### Git、Worktree、Paseo 和 GitHub 怎么配合？

| 你要做的事 | 用什么 | 怎么确认做对了 |
|---|---|---|
| 说明谁做什么 | GitHub Issue | 每个子任务都有交付范围和验收条件。 |
| 给任务分配开发位置 | Git 分支与 Worktree | 分支记录独立的提交进度，工作树提供实际目录和暂存区。 |
| 把工作交给 AI | Paseo 工作区与 Agent | Agent 报告的目录、分支和起始提交与任务一致。 |
| 核对改动、交付版本 | GitHub PR 与 Release | PR 能查看具体提交和差异，Release 能找到获准发布的版本及附件。 |

　　**并行篇结束时，试着交出三份结果**：一张 Agent、目录与分支的对应表，一组能单独审核的 PR，一份写明测试了哪些提交、哪些场景通过的借还记录。下方的真实案例可以用来对照。

### 真实现场：两位 Agent 同时工作时，先查什么？

　　先看目录，再看状态。制作 v1.0.3 时，配图与读者预审分别在 `docs-visual-103` 和 `review-reader-103` 里进行。同一次查询中，两位 Agent 都显示 `running`。这能说明当时都在运行，不能说明都已交付，更不能据此计算提速倍数。

![Paseo 实测摘录：协作全景图与读者独立验收分别在两个目录，同次查询均为 running](assets/images/collaboration/02-parallel.png)

　　上图是 **Paseo 命令行实测结果的脱敏摘录**，不是桌面界面。对照[图片来源与核对方法](assets/README.md)，试着找出同名目录在 Git 和 Paseo 中分别对应哪一行。

<details>
<summary><strong>展开对照｜三个 Paseo 工作区与三棵 Git 工作树</strong></summary>

　　**先找工作区。** 左列是目录末段，中间是隔离类型，右列是工作区名称。工作区名称可以自定义，不能单凭名字判定分支。

![Paseo 三个工作区：首页与发布、协作全景图、读者独立验收；类型均为 worktree](assets/images/collaboration/01-workspaces.png)

　　**再核对 Git。** 在下图找到相同目录。创建时三棵树都指向 `822c7ac`，但右侧方括号里的分支各不相同。这个短编号属于 v1.0.3 的准备阶段，不要拿它当自己的练习结果。

![Git 工作树实测摘录：三个平级目录的起点相同，分别检出首页、配图和试读分支](assets/images/collaboration/03-worktrees.png)

　　换到自己的项目，按[第 7 课](labs/007-paseo.md)查实际启动目录、当前分支和公共 Git 目录，再按[第 21 课](labs/021-isolation-check.md)验证暂存区隔离。

</details>

## 六、学习路线｜八篇，十三个阶段，50 课

　　展开一个阶段，点课名进入实验。**把[进度表](LEARNING_CHECKLIST.md)复制到自己的笔记里**，停下时记住本次证据和下次第一步。回来先核对现场，不要重复已完成的操作。想一页浏览所有课程，可看[完整课表](labs/README.md)。

<details>
<summary><strong>展开学习路线图｜从建库到独立交付</strong></summary>

```mermaid
flowchart TD
    A["1–3　建仓、建分支、第一次合并"] --> B["4–6　创建工作树，验证隔离"]
    B --> C["7–8　接入 Paseo，拆分任务"]
    C --> D["9–11　提交、推送、审核 PR"]
    D --> E["12–13　同步与验收单个任务"]
    E --> F["14–18　分配六个角色和工作树"]
    F --> G["19–25　并行开发、审核、联调与复盘"]
    G --> H["26–29　对比共享目录与独立工作树"]
    H --> I["30–33　解决冲突、验证依赖与顺序"]
    I --> J["34–35　接管任务、验证归档与恢复"]
    J --> K["36–40　管理任务和依赖"]
    K --> L["41–45　持续检查、预览与回退"]
    L --> M["46–50　调度、独立交付与结业"]
```

</details>

### <img src="assets/images/start/part-1.png" width="30" align="middle" alt=""> 01｜基础篇 · 自己先走完一次交付（第 1～13 课）

　　先用两份小文件练流程：`docs/book.md` 写书目字段，`examples/book.txt` 放一条示例。此时还不用写应用。

　　前 3 课用 GitHub 网页，第 4 课开始用本机 Git，第 7 课接入 Paseo。没有 Paseo 也能练 Git 操作，但不能据此认定已验证工作区绑定。

<blockquote>

<details>
<summary><strong>阶段一</strong> · 第 1～3 课｜建练习库，完成第一次合并</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-001 · 创建练习仓库](labs/001-repository.md) | `main` 上有 README，能打开初始提交。 |
| [LAB-002 · 创建 develop 并制造差异](labs/002-branches.md) | 两个分支从同一点出发，后来新增的说明只在 `main` 可见。 |
| [LAB-003 · 创建第一个 PR](labs/003-first-pr.md) | 以 `develop` 为接收方合并 `main` 的说明。两边 README 相同，最新提交号可以不同。 |

</details>

<details>
<summary><strong>阶段二</strong> · 第 4～6 课｜只克隆一次，打开两个分支</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-004 · 克隆一次，读懂 origin](labs/004-clone.md) | 能区分 GitHub 分支、本地分支和本地记录的 `origin/develop`。 |
| [LAB-005 · 创建平级工作树](labs/005-add-worktree.md) | `main/` 与 `develop/` 并排存在，各自检出对应分支。 |
| [LAB-006 · 验证共享与隔离](labs/006-isolation.md) | 两个工作树的 Git 公共目录相同，暂存区路径不同。 |

</details>

<details>
<summary><strong>阶段三</strong> · 第 7～8 课｜接入 Paseo，创建独立任务树</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-007 · 接入已有 Worktree](labs/007-paseo.md) | 分别打开总控和集成工作区，实际启动路径、分支与预期一致。 |
| [LAB-008 · 拆分父子 Issue，创建任务树](labs/008-issue.md) | 子任务出现在父任务下；`docs/book` 从 `develop` 起步，工作目录为 `docs-book/`。 |

</details>

<details>
<summary><strong>阶段四</strong> · 第 9～11 课｜提交两份文件，发起并审核 PR</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-009 · 分两次暂存文件](labs/009-index.md) | 能指出工作目录、暂存区和上次提交分别包含哪个版本；集成工作树仍然干净。 |
| [LAB-010 · 核对身份、提交并推送](labs/010-publish.md) | 提交不暴露私人邮箱；本地任务分支、上游引用与 GitHub 的提交号一致。 |
| [LAB-011 · 创建 PR、逐行审核并合并](labs/011-review.md) | 方向是 `docs/book → develop`；审核意见已发布，不再是 `Pending`，PR 显示 `Merged`。 |

</details>

<details>
<summary><strong>阶段五</strong> · 第 12～13 课｜同步 develop，验收并安全收尾</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-012 · 获取更新并快进本地 develop](labs/012-sync.md) | 能解释为什么 Fetch 后文件可能还没出现；同步后两侧独有提交数为 `0 0`，两份文件都在。 |
| [LAB-013 · 关闭子任务，检查清理范围](labs/013-cleanup.md) | 父任务进度更新，成果仍在 `develop`。能区分远端分支、本地分支、工作树和 Paseo 工作区；删除操作可跳过。 |

</details>

</blockquote>

**进入并行篇前，先核对两件事：**

- 对照[基础篇验收表](docs/field-guide/verification.md)，确认两份文件已经进入 `develop`，而 `main` 没有这次任务的改动。
- 保留平级的 `main/` 和 `develop/` 即可，不用恢复已清理的任务树。

### <img src="assets/images/start/part-2.png" width="30" align="middle" alt=""> 02｜并行篇 · 让六个 Agent 协作（第 14～25 课）

　　四个 Agent 开发，一个独立审核，一个记录教程。先分配每个文件由谁修改，再让各自的工作树接入 Paseo。

　　只练调度可以从纸面分工开始；实际启动需要可用的 Agent，自己写页面需要 HTML、CSS 和 JavaScript 基础。

<blockquote>

<details>
<summary><strong>阶段六</strong> · 第 14～18 课｜拆分六个角色，建立六棵工作树</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-014 · 设计并行任务](labs/014-task-design.md) | 13 个源码文件各有唯一作者，跨页用例有验收人。 |
| [LAB-015 · 建立父子 Issue](labs/015-sub-issues.md) | 从六个子项都能回到同一个父任务。 |
| [LAB-016 · 固定 AGENTS.md 与契约](labs/016-contract.md) | 各角色收到同一版本，能解释失败时谁负责不保存。 |
| [LAB-017 · 批量创建工作树](labs/017-batch-worktrees.md) | 六个任务分支的完整起始提交一致。 |
| [LAB-018 · 接入已有路径](labs/018-existing-worktrees.md) | Paseo 启动目录各不相同，Git 登记没有重复增加。 |

</details>

<details>
<summary><strong>阶段七</strong> · 第 19～25 课｜并行开发、独立审核、联调与复盘</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-019 · 分轮启动](labs/019-parallel-start.md) | 先核对每个 Agent 的路径、分支和起点，再按职责放行。 |
| [LAB-020 · 监控状态](labs/020-monitoring.md) | 每项阻塞都有证据和下一位负责人。 |
| [LAB-021 · 验证隔离](labs/021-isolation-check.md) | 文件、暂存区、浏览器数据分别核对。 |
| [LAB-022 · 独立 PR](labs/022-independent-pr.md) | 每个功能只提交自己的文件，目标为 `develop`。 |
| [LAB-023 · AI 只读审核](labs/023-ai-review.md) | 问题可定位到确切提交和代码行。 |
| [LAB-024 · 临时集成测试](labs/024-integration.md) | 不合并分支也能检查同一组合的借还闭环。 |
| [LAB-025 · 证据复盘](labs/025-retrospective.md) | 区分已测版本、当前候选和实际合并结果。 |

</details>

</blockquote>

**学完怎样判断自己会了？**

- 选一次借出操作，说明它依赖哪几个 Agent 的代码、审核的是哪些提交、组合测试是否通过。
- 对照[第 25 课复盘表](labs/025-retrospective.md)检查记录。临时联调通过不等于已经合并或发布。

### <img src="assets/images/start/part-3.png" width="30" align="middle" alt=""> 03｜对照篇 · 同样的文件，为什么提交结果不同？（第 26～29 课）

　　[先看实测结果](cases/agent-modes.md)：七个 Agent 分三组完成同样的三份文件。请在新建的无远端沙盒里复现风险，不要在日常仓库尝试覆盖。

<blockquote>

<details>
<summary><strong>阶段八</strong> · 第 26～29 课｜顺序提交、共享目录、独立工作树与原生建树</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-026 · 单 Agent 顺序交付](labs/026-solo.md) | 三次提交各只有一个目标文件。 |
| [LAB-027 · 三个 Agent 共享目录](labs/027-shared.md) | 能区分暂存内容混入提交与未暂存文字被覆盖。 |
| [LAB-028 · 三棵独立工作树](labs/028-isolated.md) | 核对三个 Index、各自的父提交及集成后的文件树。 |
| [LAB-029 · Paseo 原生建树与接入已有目录](labs/029-native-worktree.md) | 能按 Git 清单说明哪一步新增了工作树。 |

</details>

</blockquote>

### <img src="assets/images/start/part-4.png" width="30" align="middle" alt=""> 04｜集成篇 · Git 能合并，就能运行吗？（第 30～33 课）

　　两个 Agent 分别改借阅天数和借书上限，改动却落在同一行。用独立沙盒重现冲突，再对照[两份真实 PR](cases/integration-order.md)，检查为什么只看 GitHub 状态会漏掉接口依赖。

<blockquote>

<details>
<summary><strong>阶段九</strong> · 第 30～33 课｜同一行冲突、退出重试、运行依赖与集成顺序</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-030 · 两棵工作树改同一行](labs/030-same-line.md) | 能从共同起点指出两方各改了什么，解释为何工作目录仍然干净。 |
| [LAB-031 · 退出冲突并重新合并](labs/031-resolve.md) | 能识别三阶段内容，退出后核实原状态，重试并保留两个需求。 |
| [LAB-032 · 验证上下游依赖](labs/032-dependency.md) | 能复现语法通过却缺少模块，并用边界值检查组合。 |
| [LAB-033 · 对照两种集成顺序](labs/033-order.md) | 能区分中间可用性、最后快照和提交历史。 |

</details>

</blockquote>

### <img src="assets/images/start/part-5.png" width="30" align="middle" alt=""> 05｜接管篇 · 换一个 Agent，如何知道上次做到哪一步？（第 34～35 课）

　　从[交接现场](cases/handoff.md)区分“已提交”“已推送”和“已开 PR”。再用一次性工作树观察归档效果，避免拿日常项目试删除。

<blockquote>

<details>
<summary><strong>阶段十</strong> · 第 34～35 课｜中断接管、归档与恢复</summary>

| 点击进入实验 | 做完后检查什么？ |
|---|---|
| [LAB-034 · Agent 中断与接管](labs/034-handoff.md) | 能从文件、暂存区、提交、远端分支和 PR 判断下一步，避免重复交付。 |
| [LAB-035 · 工作区归档与工作树恢复](labs/035-lifecycle.md) | 能分别核实目录、工作树登记和分支，用保留的提交重建工作树。 |

</details>

</blockquote>

### <img src="assets/images/start/part-6.png" width="30" align="middle" alt=""> 06｜管理篇 · 谁在等谁，下一步该派给谁？（第 36～40 课）

　　先用纸笔画一张排期表。网页实操另用空白私有练习库，没有 Projects 权限也能用 Issues 和本地快照说明阻塞原因。

<blockquote>

<details>
<summary><strong>阶段十一</strong> · 第 36～40 课｜任务分诊、里程碑、依赖与排期</summary>

| 实验 | 做到什么算通过 |
|---|---|
| [LAB-036 · 没有 Projects 也能做看板](labs/036-board.md) | 用相同筛选条件复原任务列表，标明哪些状态不是自动更新的。 |
| [LAB-037 · 任务分诊](labs/037-triage.md) | 用类型、标签、负责人和优先级分别回答四个问题。 |
| [LAB-038 · 里程碑和进度分母](labs/038-milestone.md) | 解释为什么七个子任务可能对应八个里程碑条目。 |
| [LAB-039 · 父子任务与阻塞关系](labs/039-dependencies.md) | 指出谁等谁，用两种方式检查依赖方向。 |
| [LAB-040 · 有并发上限的周计划](labs/040-planning.md) | 在两个位置的限制下补位，并写出能复算的周报。 |

</details>

</blockquote>

### <img src="assets/images/start/part-7.png" width="30" align="middle" alt=""> 07｜验证篇 · 检查变绿，能直接上线吗？（第 41～45 课）

　　先在临时克隆验证错误能被拦下，再用两个本机站点排练回退。不需要公开网站。

<blockquote>

<details>
<summary><strong>阶段十二</strong> · 第 41～45 课｜自动检查、定位失败、本机预览与回退</summary>

| 实验 | 做到什么算通过 |
|---|---|
| [LAB-041 · 本地质量检查](labs/041-local-checks.md) | 在练习副本看到检查通过、拒绝反例、修复后通过。 |
| [LAB-042 · 最小权限的 GitHub Actions](labs/042-actions.md) | 能解释哪次提交触发了检查，工作流能读写什么。 |
| [LAB-043 · 定位 PR 检查失败](labs/043-checks.md) | 把日志对应到文件和版本，修复后查新一轮检查。 |
| [LAB-044 · 从提交导出书屿](labs/044-preview.md) | 只从固定提交导出站点，证明预览不包含草稿。 |
| [LAB-045 · 部署前先练回退](labs/045-deployment.md) | 识别漏件，恢复旧版本并区分本机预览与真实部署。 |

</details>

</blockquote>

### <img src="assets/images/start/part-8.png" width="30" align="middle" alt=""> 08｜结业篇 · 独立带队完成一次键盘改造（第 46～50 课）

　　从 `v0.3.0` 取未改的书屿，在独立练习库交付“跳到主要内容”。练习用新版工具，不在教材库里重做。

<blockquote>

<details>
<summary><strong>阶段十三</strong> · 第 46～50 课｜任务契约、并行交接、独立验收与评分</summary>

| 实验 | 做到什么算通过 |
|---|---|
| [LAB-046 · 写清任务契约](labs/046-contracts.md) | 列出每个文件的唯一写入者、交付接口和停手条件。 |
| [LAB-047 · 只读排班](labs/047-dispatch.md) | 手排后运行调度器，区分就绪、入选与实际启动。 |
| [LAB-048 · 并行派工与交接](labs/048-parallel.md) | 核实两棵工作树及各自负责人，交接时不重复写入。 |
| [LAB-049 · 审核与放行](labs/049-gates.md) | 逐页验证键盘焦点，写明拒收原因与复测版本。 |
| [LAB-050 · 结业项目与评分](labs/050-capstone.md) | 交出可复现的交接单，满足三项必过条件且至少得 80 分。 |

</details>

</blockquote>

　　**最后三课共用一份现场，别重复建库。** 按 [048 的操作顺序](labs/048-parallel.md)分三轮完成：

1. 050 只建起点 → 048 建树。
2. 049 纸面判断 → 050 开发与集成。
3. 049 实测 → 050 评分。

## 七、真实案例｜一个 Agent 如何对应一棵工作树？

　　以图书管理为例：总控从 `develop` 建立 `feature/books` 分支和 `feature-books/` 工作树，在 Paseo 选择**已有 Worktree**，把 Agent B 放进这个工作区。B 的提交进入 [PR #21](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/21)，不需要等首页完成才开始写代码。

　　**Git Worktree 分开工作文件和暂存区，Paseo 管理工作区和会话。** 工作树并不限制 Agent 访问其他目录，也不隔离端口和浏览器数据。亲手验证：[建树](labs/017-batch-worktrees.md) → [接入](labs/018-existing-worktrees.md) → [启动](labs/019-parallel-start.md) → [检查隔离](labs/021-isolation-check.md)。

<details>
<summary><strong>展开协作流程图｜开发、审核、编写教程和发布</strong></summary>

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

</details>

### 真实分工：六棵任务树，五份 PR

　　下图是书屿四份开发 PR 的合并记录。第五份是记录者 F 当时单独提交的教程。**自己跟做时只开四份开发 PR**：审核者 E 和记录者 F 均不写入练习库。F 按 [第 25 课](labs/025-retrospective.md) 整理证据，不需要再编一套教材。

![GitHub 实际 PR 列表：书屿首页、图书、借阅和读者四项功能分别合并，编号为 22、21、20、19](assets/images/collaboration/04-pull-requests.png)

<details>
<summary><strong>展开六个角色的工作区、分支与 PR 对照表</strong></summary>

　　以下是 [v0.2.0 实验](cases/parallel-library.md)的本地平级目录。`main/` 和 `develop/` 分别用于总控和集成，不计入六棵任务树。远端任务分支已清理，仍可从 PR 查看交付记录。

| Paseo 工作区 / Agent | 本地工作树 | 任务分支 | 交付记录 |
|---|---|---|---|
| 04 · A 首页与公共模块 | `feature-home/` | `feature/home` | [#22](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/22) |
| 05 · B 图书管理 | `feature-books/` | `feature/books` | [#21](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/21) |
| 06 · C 读者管理 | `feature-readers/` | `feature/readers` | [#19](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/19) |
| 07 · D 借阅管理 | `feature-loans/` | `feature/loans` | [#20](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/20) |
| 08 · E 独立审核 | `review-library/` | `review/library` | [只读审核 #17](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17) |
| 09 · F 并行实验教程 | `docs-parallel-labs/` | `docs/parallel-labs` | [#23](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/23) |

</details>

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

### 跟踪一次真实修复：同名读者来还书，怎么知道是哪一位？

1. **先找任务。** 从[父任务 #12](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/12) 找到[借阅任务 #16](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/16)。对照上表，D 在 `feature-loans/` 工作，提交到 `feature/loans`。这不是 B 开发图书页面的目录。
2. **再看谁改了代码。** [审核 Agent E 的记录](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17#issuecomment-8135896304)指出同名对象不易区分。D 在原 PR 内[补上图书和读者编号](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/d148cf78c0cfe40700a723d3714f0769fa437bb7)，E 复核原问题。
3. **最后比对版本。** 打开 [PR #20 的提交列表](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/20/commits)。D 后来又修了同名不同作者的情况。你能解释为什么 E 的复核不能自动覆盖最后这次提交吗？[对照复盘](cases/parallel-library.md)。

<details>
<summary><strong>查看审核记录截图｜还有哪一个问题被交回开发者？</strong></summary>

![GitHub 独立审核记录：同名读者问题已经复核，但同名不同作者仍需交回借阅模块开发者](assets/images/collaboration/05-review.png)

　　[打开原始记录](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17#issuecomment-8135896304)。复核覆盖当时提交，后续修改要重新检查。

</details>

　　GitHub 上能核对任务、提交与审核，但仅凭多个 PR 不能证明用了多棵工作树。自己复现时，请在每个 Paseo 工作区留下[路径和分支核对结果](labs/018-existing-worktrees.md)，再[比较各自的暂存区](labs/021-isolation-check.md)。

## 八、卡住了，先查哪一步？

- **两个目录的文件一样，怎么确认隔离了？** [比较公共 Git 目录和各自的暂存区](docs/field-guide/worktrees.md)。
- **GitHub 已合并，为什么本机没有变化？** [看一次真实同步的三个时间点](cases/issue-3.md)。
- **不知道如何给 Agent 下任务？** 先看[单任务授权示例](prompts/handbook.md)，再按[并行角色模板](prompts/parallel.md)逐个核对回执。
- **单独打开功能页面报错？** 先确认公共脚本是否齐全，再按[第 24 课](labs/024-integration.md)临时组合四份代码。

## 九、学习资料与离线下载

### v1.0.4｜按用途下载 50 课

　　[v1.0.4 发布页](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.4)提供带学习导航和章节图标的自学手册、完整教材和[版权与转载说明](LICENSE-DOCS.md)。需要本地运行实验时，先看[教材获取与目录核对](docs/field-guide/materials.md)。

| 想做什么 | 选哪份材料 |
|---|---|
| 离线阅读 | [单页 HTML 手册](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.4/Git-Paseo-v1.0.4.html)，下载后用浏览器打开。 |
| 看源码、跑脚本 | [完整教材 ZIP](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.4/Paseo-Labs-v1.0.4.zip)，含书屿和工具，不含 Git 历史。 |
| 断网练习 Git 和结业项目 | [脱敏练习库 Bundle](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.4/Paseo-Practice-v1.0.4.bundle)，含练习用 `v0.3.0`、`v1.0.0`、`v1.0.1`、`v1.0.2`、`v1.0.3` 和 `v1.0.4`。 |
| 校验下载 | [SHA256SUMS.txt](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.4/SHA256SUMS.txt)；在下载目录用 `shasum -a 256 文件名`，与对应行逐字核对。 |

　　离线练习库保留文件快照和提交关系，替换了历史中的非隐私保护邮箱，因此**提交号与正式仓库不同**。只在新目录练习，不要推送到正式仓库。需要核对真实 PR 或提交号时，请使用[正式仓库](https://github.com/gmfrankwork/paseo-ai-agent-worktree)的完整克隆。

　　在保存 Bundle 的下载目录打开 Bash，确认 `paseo-practice` 尚不存在，执行以下命令。`-b main` 指定起始分支，`--tags` 读取本地文件中的练习标签，不需要网络：

```bash
git clone -b main Paseo-Practice-v1.0.4.bundle paseo-practice && cd paseo-practice
git fetch origin --tags
git rev-parse HEAD 'v1.0.4^{commit}' 'v0.3.0^{commit}'
```

　　第一行失败就停止。预期前两个编号相同，第三个是较早的起点。此处 `origin` 是下载文件，不是 GitHub 远端。

　　第 36～50 课请使用含这些课程的源码和配套工具，不能用 v0.3.0 附件代替。Projects、公开部署均为选学；本次没有启用 Pages，也不把 AI 复核当作陌生初学者实测。

<details>
<summary><strong>历史版本与下载｜按版本从新到旧</strong></summary>

[v1.0.3 协作总览与实测图解](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.3) · [书屿](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.3/shuyu-v1.0.3.zip) · [手册](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.3/Git-Paseo-v1.0.3.html) · [教材](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.3/Paseo-Labs-v1.0.3.zip) · [练习库](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.3/Paseo-Practice-v1.0.3.bundle) · [校验清单](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.3/SHA256SUMS.txt)

[v1.0.2 排版、署名与分项许可](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.2) · [书屿](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.2/shuyu-v1.0.2.zip) · [手册](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.2/Git-Paseo-v1.0.2.html) · [教材](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.2/Paseo-Labs-v1.0.2.zip) · [练习库](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.2/Paseo-Practice-v1.0.2.bundle) · [校验清单](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v1.0.2/SHA256SUMS.txt)

[v1.0.1 自学指南、进度表与 AI 助教卡](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.1)

[v1.0.0 首个完整 50 课版本及原始附件](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.0)

[**v0.3.0 多 Agent 对照、冲突与接管**](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.3.0) · [下载 35 课离线手册](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v0.3.0/Git-Paseo-v0.3.0.html) · [含实验脚本的完整教材 ZIP](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v0.3.0/Paseo-Labs-v0.3.0.zip)

[v0.2.1 学习路线与文档导航](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.2.1) · [下载 v0.2.1 离线手册（25 课）](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/download/v0.2.1/Git-Paseo-v0.2.1.html) · [查看后续任务](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/2)

[v0.2.0 并行篇与书屿](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.2.0) · [v0.1.0 基础篇](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v0.1.0)

</details>

## 十、项目结构与贡献指南

<details>
<summary><strong>展开仓库目录｜查找教材、实验、工具和案例</strong></summary>

　　这些是**每份仓库快照中的内容**，不同于上面的本地工作树。可对照[单任务练习目录](docs/field-guide/worktrees.md)理解两者的区别。

| 入口 | 用途 |
|---|---|
| [docs/](docs/README.md) · [field-guide/](docs/field-guide/README.md) | 准备环境、理解工作树、核对基础篇验收记录。 |
| [tools/](tools/README.md) | 从离线快照看任务、排班，或从提交导出站点。 |
| [scripts/](scripts/README.md) | 本地复现 `.github/workflows/` 所用的课程静态检查。 |
| [labs/](labs/README.md) | 按十三个阶段查找每课操作与验收目标。 |
| [cases/](cases/README.md) | 对照真实 Issue、提交、审核与集成过程。 |
| [prompts/](prompts/README.md) · [AGENTS.md](AGENTS.md) | 选择角色提示词，核对授权和文件归属。 |
| [apps/](apps/README.md) · [library-demo/](apps/library-demo/README.md) | 启动静态应用，手工验证借还流程。 |
| [assets/](assets/README.md) | 查看教程配图的来源与用途。 |
| [faq/](faq/README.md) | 排查目录、暂存、同步和审核状态问题。 |

</details>

　　没有写权限也能贡献：先 Fork 到自己的账号，在副本的任务分支上修改，再向本项目 `develop` 提交 PR。请在 PR 中注明素材来源与许可，确认你有权按对应条款提交。PR 不会自动改变正式内容。

　　遇到卡点，请在 [Issues](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues) 提供实验编号、步骤、预期和脱敏后的实际结果。贡献教程请看[编写规范](docs/WRITING_GUIDE.md)，从 `develop` 建任务树并向 `develop` 提 PR；合并和发布需人工批准。

## 十一、作者与版权声明

课程作者与维护者：[frank（@gmfrankwork）](https://github.com/gmfrankwork) · [原始仓库](https://github.com/gmfrankwork/paseo-ai-agent-worktree) · [版权与转载说明](LICENSE-DOCS.md)

- **示例代码和脚本**：[MIT](LICENSE)。允许商用；分发副本或实质性部分时保留版权和许可声明。
- **新增原创教程**：自[分项许可说明](LICENSE-DOCS.md)生效起，有权授权的新增原创教学内容采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（署名、非商业性使用、相同方式共享）。
- **既有内容**：包括 `v1.0.1` 在内，已经按 MIT 提供的内容仍可按 MIT 使用。第三方材料依原条款。转载示例与授权范围见[版权说明](LICENSE-DOCS.md)。
