# LAB-013｜关闭子任务，区分四个清理对象

[全部 35 课](README.md) · 上一步：[LAB-012 · 从远端合并到本地快进](012-sync.md)

## 1. 实验基本信息

位置：练习库网页与 ~/project/book-flow-lab/develop/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

关闭子任务，区分四个清理对象。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已验收合并结果；清理可选。只读模式读者做到预演就停。

## 4. 实验开始前的状态

记录集成分支和来源分支完整 ID，不以名称代替。

## 5. 相关概念与工作原理

任务状态、远端分支、远程跟踪引用、本地分支、工作树和 Paseo 工作区各自有状态。

## 6. 实验操作步骤

1. `Issues → 子任务` 按实际证据勾选三项。评论写明 PR 号、开发和集成提交、验证结果和遗留项，点 `Comment`。选择 `Done` 或 `Close as completed`，刷新父任务。只有该子任务时应为 1/1，保留父任务。
2. 执行目录：`~/project/book-flow-lab/develop/`。记录任务分支完整 ID 用于恢复。检查云端的任务分支若存在，是否仍指向同一提交；有新提交就停。

```bash
git rev-parse docs/book
git ls-remote --heads origin docs/book develop
git branch --merged develop
git worktree list
git -C ../docs-book status --short --ignored -uall
```

`--merged` 列出已包含在 develop 历史中的分支；必须看见 docs/book。`--ignored` 连被忽略的本地资料也检查，最后一条必须无输出。

> [!CAUTION]
> 以下仅清理自己的练习任务，获得授权再做。没有备份的本地资料、未结束的 Agent、运行中的终端或无法确认的目录都意味着停止。绝不删除 main/、.git 或其他任务树。

3. `PR → Conversation → Delete branch` 只删远端任务分支；若已经自动删除，跳过。`Restore branch` 如可用可恢复该远端分支，不能恢复本地未提交文件。
4. 执行目录仍为 `~/project/book-flow-lab/develop/`：

```bash
git branch -r
git remote prune origin --dry-run
git branch -vv
```

若仅预告删除 `origin/docs/book` 且确认无误，可在同目录执行 `git remote prune origin`，再查 `git branch -vv`。预演无输出且跟踪引用已消失则跳过。`gone` 是上游引用消失，`+` 表示另一棵树占用此分支，`*` 是当前分支。
5. Paseo 中停止练习 Agent，保存需要的对话、关闭任务终端。归档与移除树的联动尚未在本案例验证。不确定选项会删除什么就取消，保留环境。如果工具已移除工作树，重新列出状态，不重复操作。

### 可选：用 Git 清理练习树（本地隔离演练，非原项目执行记录）

> [!WARNING]
> 下面会删除整个 docs-book/ 目录。回到 develop/，重新做第 2 步检查；只有目标路径、提交、干净状态都确认且不再需要此目录时才逐条执行。不要使用强制参数。

```bash
git worktree remove ../docs-book
git worktree list
git branch -d docs/book
git branch -vv
```

先解除占用，再用小写 `-d` 删除已集成的本地分支。每一步出错立即停止。

## 7. 真实项目案例

正式项目删除远端后仍有四个工作树；之后出现 gone。没有证据确认那一次清理由哪个进程执行。

## 8. 不同方案对比

保留分支仅移除干净树也可以；想继续开发就两者都留。

## 9. 常见问题与解决方法

提示分支仍被使用，返回 worktree list 查真实目录；不要用大写强删。

## 10. 异常恢复方法

仅在目录和分支均已移除、记录提交仍存在时，可在 develop/ 用 `git worktree add -b docs/book ../docs-book 完整提交ID` 恢复已提交版本；若分支仍在则不用 -b，改用 `git worktree add ../docs-book docs/book`。

## 11. 实验验收清单

- [ ] 父任务保持打开，集成文件仍可读；记录实际保留的工作树、工作区和分支，不把预演当删除。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：练习库网页与 ~/project/book-flow-lab/develop/。目标：父任务保持打开，集成文件仍可读；记录实际保留的工作树、工作区和分支，不把预演当删除。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

为什么已关闭的 Issue 还显示未完成任务？

## 14. 参考答案

正文所有 Markdown 复选框和正式子任务是不同统计，关闭不自动逐项勾选。

## 15. 实验总结

远端删除不能替代本地清理。

## 16. 下一节学习内容

基础篇结束。先[对照案例](../cases/issue-3.md)核对[验收表](../docs/field-guide/verification.md)。确认 `develop` 已同步后，继续 [LAB-014 · 把图书馆拆成可并行的任务](014-task-design.md)。不必恢复已清理的 `docs-book/`。
