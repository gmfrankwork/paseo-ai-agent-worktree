# LAB-003｜让 develop 收到 README

[全部 50 课](README.md) · 上一步：[LAB-002 · 制造可解释的分支差异](002-branches.md)

## 1. 实验基本信息

位置：练习库 → Pull requests。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

让 develop 收到 README。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

main 比 develop 多一次 README 提交。

## 4. 实验开始前的状态

记录两分支 README 的差异。

## 5. 相关概念与工作原理

Pull Request（PR）是请他人检查并集成差异的请求。创建并不改变目标分支。

## 6. 实验操作步骤

1. 在个人练习库 → `Pull requests`，先查开放和已关闭列表；已有本次请求就打开核对，不重复创建。否则点 `New pull request`，选 **base: develop ← compare: main**。base 接收修改，compare 提供修改。
2. 对照 002，只有 `README.md` 末尾新增的那行才继续。点 `Create pull request` 进入表单，标题填「同步项目说明到 develop」，确认方向并提交。记下 PR 链接，状态应为 `Open`；在 `Files changed` 复查差异。

> [!WARNING]
> 下一步会改变练习库的 `develop`。只有本人已确认目标、内容、权限和所需检查均通过才合并；没有相应权限、选项或已有新提交就停下。

3. 在 PR 的 `Conversation` 合并区下拉选择 `Create a merge commit` → `Merge pull request` → `Confirm merge`。刷新找 `Merged`。不要删除长期分支。

验收：两边 README 一致。`develop` 多一条合并提交是正常的，不用反向再合一次。若没有差异，检查是否先建分支再改 `main`；若组织禁止合并，不要绕过规则，请有权限的维护者审核。

真实案例（只读参考）：[README 更新 bffbf99](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/bffbf99) → [PR #1](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/1) → [合并提交 7721040](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/7721040)。你的编号和提交 ID 会不同。

`Files changed` 查看绿色新增行和红色删除行；确认没有额外文件。合并后 `Code → develop → Commits` 打开最新提交，找两个父提交链接。回到 main，它不应多出此次合并记录。

## 7. 真实项目案例

项目 [PR #1](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/1) 的方向与后续任务 PR 不同：这是初始化特例。

## 8. 不同方案对比

Merge commit 保留两条历史；Squash 把整批改动写成新提交；Rebase 逐个重放，GitHub 会生成新 ID。后两者不能照搬本课的祖先计数。

## 9. 常见问题与解决方法

若方向反了，在创建前调换下拉框。

## 10. 异常恢复方法

已创建但未合并可关闭错误 PR，再按正确方向新建；已误合并则先通知维护者，不强推。

## 11. 实验验收清单

- [ ] PR 为 Merged，两边 README 相同而最新 ID 不同。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：练习库 → Pull requests。目标：PR 为 Merged，两边 README 相同而最新 ID 不同。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

文件相同是否一定意味着提交相同？

## 14. 参考答案

不一定；父提交、提交说明等也参与确定提交 ID。

## 15. 实验总结

PR 方向决定谁接收修改。

## 16. 下一节学习内容

在笔记保存 `main` 的 README 提交和 `develop` 的合并提交；下一课会与本机副本比对。第一次用终端，先做[终端入门](../docs/getting-started/Terminal.md)和 [Git 准备](../docs/getting-started/Git.md)，再进 [LAB-004 · 只克隆一次，读懂 origin](004-clone.md)
