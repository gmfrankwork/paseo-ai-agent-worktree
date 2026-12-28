# 从一个借还闭环到六棵工作树｜父任务 #12

[课程入口](../README.md) · [并行实验](../labs/014-task-design.md) · [共享契约](../AGENTS.md) · [分角色提示词](../prompts/parallel.md)

## 1. 这次要解决的问题

单任务案例 [Issue #3](issue-3.md) 可以把一份差异交给一个人检查。「书屿」不同：图书页允许删除一本书，可能让借阅页丢失历史。把两个页面放进不同工作树能避免互相覆盖文件，却不能自动保证两个操作的含义一致。

[父任务 #12](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/12) 将页面开发、独立审核和教程分开。以下依据总控提供的调度、审核与回归记录、共享契约和本地 Git 登记整理，描述的是本轮实验快照，不是远端实时状态。项目编号只用于查证，不用于读者的练习库。

## 2. 起点和分工｜项目记录

六棵树均从 [0c42d6f](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/0c42d6f) 建立。下表路径只保留目录末段；在教程工作树内通过 Git 工作树列表核对过目录与分支关系。起始提交相同不表示此后各树的文件同步。

| 任务 | 目录 | 分支 | 交接物与限制 |
|---|---|---|---|
| [A #13](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/13) | `feature-home/` | `feature/home` | 首页、导航、公共样式与数据接口，4 个文件 |
| [B #14](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/14) | `feature-books/` | `feature/books` | 图书管理，3 个文件 |
| [C #15](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/15) | `feature-readers/` | `feature/readers` | 读者管理，3 个文件 |
| [D #16](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/16) | `feature-loans/` | `feature/loans` | 借阅管理，3 个文件 |
| [E #17](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17) | `review-library/` | `review/library` | 只读审核，无源码写入权 |
| [F #18](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/18) | `docs-parallel-labs/` | `docs/parallel-labs` | 教程、契约、案例、运行说明；不实现页面 |

这里有六个任务分支，但只有四份功能变化需要组合。审核者需要一个干净入口读取指定提交，而不是第五份业务代码。教程作者需要真实版本与证据，而不是从设计稿推测运行效果。

## 3. 两个容易误读的启动细节

1. **请求方式和结果类型不同。** 总控记录显示，Paseo 工作区 04～09 使用 `local` 指定已有路径，实际返回 `worktree`。判断是否复用，要看执行前后的 Git 登记、真实启动路径和分支。不能把返回值改写为请求时选择了「新建 worktree」，也不能把一次工具调用记录推广成所有客户端的界面规则。练习见 [LAB-018](../labs/018-existing-worktrees.md)。
2. **契约先于文档。** 此次启动通过提示词下发共享契约，不是自动加载根 `AGENTS.md`。该文件是 #18 随后整理的通用规则和本次约定。开发者的提交、推送和 PR 授权不能由 #17 或 #18 继承。

### 3.1 并发调度的证据

总控核对了下列五位智能体的父级，均为同一位父智能体。创建时间来自 Paseo 调度记录，日期为 **2026-12-28，UTC**。

| 角色 | 创建时间 | 调度关系 |
|---|---|---|
| A 首页 | `01:05:43.930` | A～D 同一次并行调用 |
| B 图书 | `01:05:43.879` | 同上 |
| C 读者 | `01:05:43.906` | 同上 |
| D 借阅 | `01:05:43.930` | 同上 |
| F 教程 | `01:05:44.252` | 同一父级下另行创建 |

这能证明 A～D 由同一次调用并发调度。创建时间不是首次写文件或完成时间，也没有可比的串行对照，不能据此计算效率倍数。

## 4. 一项规则如何跨越四个 PR｜验收设计

假设新书已借出。D 要写入 `returnedAt=null` 和两份名称快照；B/C 要根据未归还记录拒绝删除；A 要从同一状态计算首页统计。归还后允许删除书和人，但 D 的旧记录仍须可读。任何一个环节只看自己的界面，都可能遗漏下一页的错误。

因此，单页模拟、固定版本的代码审核、同源浏览器组合验证、合入后的目标分支复测要分开记录。[LAB-024](../labs/024-integration.md) 提供只适用于独立新增文件的练习方案，不代表历史上实际执行过该脚本。

## 5. 证据台账｜从初版审核到修订版回归

### 5.1 四份独立差异

下表按角色而非 PR 编号排列。提交使用短标识；初版列对应 E 的只读审核，回归列对应总控实际组合的版本。四份差异共 13 个独立文件，无重复路径。

| 角色与 PR | 初版 | 回归版本 | 文件数 |
|---|---|---|---|
| A [#22](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/22) | `ced8302` | `1e0bdeb` | 4 |
| B [#21](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/21) | `819f31c` | `819f31c` | 3 |
| C [#19](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/19) | `a382499` | `a382499` | 3 |
| D [#20](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/20) | `4a7093d` | `d148cf7` | 3 |

### 5.2 初版审核发现了什么？

E 在 #17 只读审核中指出两项 P2 问题：日期字符串 `"0"` 可能被当成有效时间；同名对象在借还时不易区分。A 和 D 分别在原 PR #22、#20 中修订，没有把修复交给审核者。核验时要区分两种来源：非法日期不覆盖由总控回归验证，同名消歧由 D 自测。不能把作者自测记成独立复测，也不能把初版报告写成修订版批准。

### 5.3 总控如何验证修订版？

总控在**临时隔离克隆**中从 `0c42d6f` 出发，按 A → B → C → D 顺序合并上表回归版本，无冲突。这不是向正式 `develop` 合并。随后用 Playwright 驱动真实 Chrome，得到以下结果：

| 检查 | 实际结果 |
|---|---|
| 宽度 1366 与 375 像素 | 四页导航可用，均无整页横向溢出 |
| 手机宽度新增图书和读者，借出并刷新 | 新增、借出成功，刷新后记录仍在 |
| 再借同一本书、删除未还书或对应读者 | 重复借出和两种删除均被阻止 |
| 归还后删除测试对象 | 书和读者均可删除，历史保留，首页数量恢复 |
| 非法日期数据 | 原数据未被覆盖 |

以上项目通过，证据只覆盖该组合与列出的场景。演示无身份认证，跨标签并发写入不具备事务保证。**截至本轮记录，功能 PR 未正式合并，未发布，未完成独立初学者复现。**

## 6. 可迁移的做法

把「文件归谁」「行为由谁保证」「最后谁来验证」写成三个不同问题。若新需求是逾期提醒，不能让首页和借阅页分别猜测到期日的算法；先约定时间边界，再让两页用同一个反例复核。按 [LAB-025](../labs/025-retrospective.md) 保存每次版本变化和未测项，不用工作区数量估算提速倍数。
