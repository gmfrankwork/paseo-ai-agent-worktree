# LAB-011｜发起 PR、逐行审核并合并

[全部 50 课](README.md) · 上一步：[LAB-010 · 保护提交身份，创建并推送原子提交](010-publish.md)

## 1. 实验基本信息

位置：练习库 → Pull requests。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

发起 PR、逐行审核并合并。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

docs/book 已推送，子任务尚未关闭。

## 4. 实验开始前的状态

对照 010 的完整 ID 核实 `Code → docs/book` 的最新提交；在 `Pull requests` 开放和已关闭列表查同一对分支，已有请求先打开判断进度，不重复建。

## 5. 相关概念与工作原理

Review 是对一批差异的反馈；Viewed 是个人阅读进度；合并才改变目标分支。

## 6. 实验操作步骤

1. `Pull requests → New pull request`，方向选 **base: develop ← compare: docs/book**。预期一个提交、两文件、+2/−0。`Able to merge` 只说明当前可合并，不是内容已经通过审核。
2. `Create pull request` → 标题「记录书目字段与示例」；正文写 `Refs #N`（N 换成 008 子编号）、文件范围、验证结果，并另起一行写 `- [ ] 合并后核对本地 develop 的两份文件`，留给 012。创建正式 PR，记下链接，按可用项分配自己与 documentation 标签；子任务界面若有 `In review` 则此时切换。
3. `Files changed` 点左侧路径逐份核对。设置中若能切换 `Unified / Split`，前者上下显示，后者左右对照；新文件主要只有新增侧。把鼠标放到示例行号 → `+`，写“示例按书号、书名排列，与说明一致”。`Add single comment` 立即单发；本次选 `Start a review`。
4. 出现 `Pending` 说明还没发布。读完文件再勾 `Viewed`，观察 `2 / 2`。右上 `Finish your review`、`Review changes` 或 `Submit review` 打开面板 → `Comment` → 填写总结 → 在面板内提交。回 `Conversation` 确认总结和逐行意见均可见，Pending 消失。不要因按钮同名重复发评论。
5. 若发现错误，回原任务树改正、精确暂存并追加提交、推送同一分支，PR 自动纳入新提交。重新检查差异再处理讨论。`Resolve conversation` 只标记讨论处理完，不会修文件。作者不能正式批准自己的 PR，仓库要求他人批准时必须等待。

> [!WARNING]
> 下一步改变共享 develop。仅在自己的练习库、已获合并授权、满足仓库审批要求且无阻塞检查时继续。单人库若不要求他人批准，由你逐行核对后决定；`Comment` 不算批准。合并前回 `Commits` 对照最新完整 ID 和刚审的版本，变化就重审。不能用管理员绕过规则。为观察清理，若仓库会自动删除分支，记录现象即可。

6. `Conversation → 合并按钮旁的下拉菜单 → Create a merge commit → Merge pull request → Confirm merge`。看到紫色 `Merged` 后，进入 `Code → develop → Commits` 记下新提交，打开两个文件核对内容。不要把 develop 再发布到 main。

## 7. 真实项目案例

[PR #4](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/4) 在第 139 行记录 Mermaid 换行 P3 建议；发布 Comment 不等于 Approved，是否阻塞取决于规则。

## 8. 不同方案对比

若只允许 Squash 或 Rebase，记录实际策略，下一课不要硬套 behind 2 或原提交祖先关系。

## 9. 常见问题与解决方法

找不到评论时检查是否只写了 Conversation 普通评论，逐行意见还在 Pending。

## 10. 异常恢复方法

误合并后保留提交号并请求维护者准备反向 PR；不要把 Revert 当关闭弹窗。

## 11. 实验验收清单

- [ ] 目标是 develop，网页可读两个文件，评论已发布，PR 明确显示 Merged。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：练习库 → Pull requests。目标：目标是 develop，网页可读两个文件，评论已发布，PR 明确显示 Merged。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

Checks 0 说明通过几项自动化检查？

## 14. 参考答案

没有可据此认定通过的检查。

## 15. 实验总结

发布意见与批准合并是不同动作。

## 16. 下一节学习内容

分别记下来源提交和 `develop` 的合并提交（不是同一个 ID）。本地文件还没更新，转到 `develop/` 做 [LAB-012 · 从远端合并到本地快进](012-sync.md)
