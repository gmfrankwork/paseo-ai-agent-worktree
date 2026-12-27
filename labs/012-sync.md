# LAB-012｜从远端合并到本地快进

[学习路线](../docs/field-guide/README.md) · 上一步：[LAB-011 · 发起 PR、逐行审核并合并](011-review.md)

## 1. 实验基本信息

位置：~/project/book-flow-lab/develop/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

从远端合并到本地快进。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已完成 LAB-011，develop 尚未由你集成；不要求后台 Fetch 关闭。

## 4. 实验开始前的状态

记录 PR 的合并 ID，尚未确认本地版本。

## 5. 相关概念与工作原理

服务器 develop 是真实远端，origin/develop 是本地缓存，develop 是可检出的本地分支。status 默认不联网。

## 6. 实验操作步骤

所有命令执行目录：`~/project/book-flow-lab/develop/`。从任意目录先定位：

```bash
cd ~/project/book-flow-lab/develop
pwd
git status -sb
git rev-parse HEAD origin/develop
git ls-remote --heads origin develop
git reflog show -5 refs/remotes/origin/develop
```

先记录三列 ID。`-5` 只显示最近五次引用更新，日志可能未启用或已过期。若两处本地 ID 已不相同，先检查是否有后台获取，不要为重现实验重置。当前分支不是 develop 或有改动行就停。

```bash
git fetch origin
git rev-list --left-right --count HEAD...origin/develop
git log --oneline HEAD..origin/develop
git diff --name-status HEAD..origin/develop
git ls-tree -r --name-only origin/develop
git ls-tree -r --name-only HEAD
```

`...` 配合 rev-list 统计双方独有提交，先左后右；log 的 `..` 取右边可达、左边不可达的提交。这里 diff 比较两个端点的文件内容。默认实验预期 `0 2`、两个 A。只在远端树里看到新文件是正常的。

> [!IMPORTANT]
> 左侧不为 0、远端 ID 与审核目标不同、文件范围意外时停止。若已是 `0 0`，跳过合并，直接验收。

```bash
git merge --ff-only origin/develop
git status -sb
git rev-list --left-right --count HEAD...origin/develop
git diff --exit-code docs/book HEAD -- docs/book.md examples/book.txt
git log --graph --decorate --oneline --all
```

快进仅前移本地分支，不再创建第三个提交。`--exit-code` 无差异返回 0；这里第一个 `docs/book` 是分支名，`--` 后才是路径。检查两个物理文件，网页 PR 正文勾选合并后验收。

## 7. 真实项目案例

[三次真实快照](../cases/issue-3.md) 中发现 `fetch origin --prune (paseo background fetch)`，说明那次更新来自后台，并非所有版本都有固定频率。

## 8. 不同方案对比

同一目录执行 `git pull --ff-only` 是另一条路径：先获取再尝试快进，不要为完成教程重复运行。

## 9. 常见问题与解决方法

看到 behind 2 且本地找不到文件，通常只完成了 Fetch。

## 10. 异常恢复方法

分叉时 `--ff-only` 会拒绝非快进。保留双方日志，先查是否误在 develop 提交，不用 hard reset。

## 11. 实验验收清单

- [ ] 工作树干净，三处 ID 一致，计数 0 0，文件与原分支一致。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：~/project/book-flow-lab/develop/。目标：工作树干净，三处 ID 一致，计数 0 0，文件与原分支一致。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

Fetch 后能读新文件但磁盘没有，可能吗？

## 14. 参考答案

可以。对象已下载，HEAD 和工作目录尚未更新。

## 15. 实验总结

先取回，再比较，最后快进。

## 16. 下一节学习内容

[LAB-013 · 关闭子任务，区分四个清理对象](013-cleanup.md)
