# 出错时先查哪一层？

[学习路线](../docs/field-guide/README.md) · [完整案例](../cases/issue-3.md)

先保存错误文本，隐去私人路径和凭据。下表的目录相对于 **`~/project/book-flow-lab/`**。只在对应目录执行该行命令。缺少目标目录就停，不要临时创建一个空目录来通过检查。

| 现象 | 从哪里查 | 判断与下一步 |
|---|---|---|
| not a git repository | 容器：`git -C main rev-parse --show-toplevel` | 容器只是父目录。找不到 main 时检查主机和克隆位置，不在容器 init。 |
| 两个目录文件一样，是同个仓库吗 | 容器：按 [006](../labs/006-isolation.md) 比较公共目录 | 路径不同可能是重复克隆；保留两边修改，别删任何 .git。 |
| already checked out | main/：`git worktree list` | 分支已被占用，打开对应工作树，不强制检出。 |
| Paseo 只显示普通项目 | 新工作区终端启动位置：`pwd` | 核对是否误选外层，正确入口为 main/；工作树列表还取决于主机。 |
| 工作区名字正确但改错了目录 | 新工作区启动位置：`git branch --show-current` | 立即停写，保存两边状态与差异。名称不是隔离保证。 |
| 文件明明在，diff 却空 | docs-book/：`git status --short -uall` | `??` 尚未跟踪，`A ` 看 cached；见 [009](../labs/009-index.md)。 |
| 提交后网页没变化 | docs-book/：`git branch -vv` | commit 不等于 push。再查网页当前分支与推送目标，别向 main 补推。 |
| 远程更新但 status 不落后 | develop/：`git ls-remote --heads origin develop` | 状态比较本地缓存。按 [012](../labs/012-sync.md) 记录后再获取。 |
| 没手动 Fetch 就 behind 2 | develop/：`git reflog show -5 refs/remotes/origin/develop` | 看更新来源。后台 Fetch 可能发生，没记录则不猜执行者。 |
| 合并后两个文件仍不存在 | develop/：`git rev-list --left-right --count HEAD...origin/develop` | 若 0 2，先检查差异再快进。若 0 0，检查 PR 目标、路径及远端实际 ID。 |
| PR 看见 Pending | 网页 Files changed → 审核面板 | 提交整次审核，回 Conversation 确认，别重复写逐行意见。 |
| 已合并还提示 Compare & pull request | 网页 Code → 分支选择器 | 可能建议把 develop 发布到 main；本练习不需要新 PR。 |
| Issue 已关闭但任务比例不满 | 网页 Issue 正文和 Sub-issues 分开看 | 正文所有复选框都会计数；后续把非验收说明写普通列表。 |
| 删除远端后 branch -vv 显示 gone | develop/：`git branch -vv` | 上游引用消失，不等于本地丢失；先验收再决定是否清理。 |
| 工作树看似干净仍怕丢文件 | develop/：`git -C ../docs-book status --short --ignored -uall` | 核对被忽略资料与备份，不确定就不删；不要直接移除主工作树。 |

## 练习：把问题交给下一位同事

不要只说“没成功”。请提供：练习编号、预期分支、实际分支、最后成功一步、脱敏的原始错误、三处 ID、是否有未保存修改。不要发完整环境变量、凭据 URL、终端历史或私人邮箱。
