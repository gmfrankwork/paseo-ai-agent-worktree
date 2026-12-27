# LAB-005｜从 main 建立平级 develop

[学习路线](../docs/field-guide/README.md) · 上一步：[LAB-004 · 只克隆一次，读懂 origin](004-clone.md)

## 1. 实验基本信息

位置：~/project/book-flow-lab/main/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

从 main 建立平级 develop。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已克隆，存在 origin/develop，无本地同名分支及目录。

## 4. 实验开始前的状态

记录 main 和 origin/develop 的指向。

## 5. 相关概念与工作原理

工作树是一份检出的文件和该目录专属的 Git 状态。创建它不需要再下载一份仓库。

## 6. 实验操作步骤

**从容器目录进入 `main/`：**

```bash
cd ~/project/book-flow-lab/main
pwd
git worktree list
```

**位置：`~/project/book-flow-lab/main/`。** 仅在本地 `develop` 分支和目标目录都尚不存在时执行：

```bash
git worktree add -b develop ../develop origin/develop
```

`-b develop` 新建本地分支，`../develop` 从当前目录上一级创建平级目录，`origin/develop` 指定起点。若写成 `./develop` 就会嵌入 `main/`。`git switch` 只会更换当前目录检出的分支，无法让两套文件同时存在。再克隆一次则会得到两个独立仓库。[查看两种做法的对比图](../docs/field-guide/worktrees.md)。

若提示分支或路径已存在，先停下，在 `main/` 查看 `git branch -vv` 和 `git worktree list`。若已有正确的配对直接验收；若路径不符，不要强制覆盖或删除 `.git`。

执行目录：`~/project/book-flow-lab/main/`，检查上游：

```bash
git -C ../develop branch -vv
git -C ../develop status -sb
```

若确认目标正确但没有上游，在同一目录执行 `git -C ../develop branch --set-upstream-to=origin/develop develop`，只配置跟踪关系，不推送。

## 7. 真实项目案例

原项目主目录 main 与 develop 平级，关联工作树不藏在主目录里。

## 8. 不同方案对比

若已有未检出的本地 develop，改在 main/ 执行 `git worktree add ../develop develop`，不要再带 -b。

## 9. 常见问题与解决方法

already checked out 表示别处可能已经使用该分支。

## 10. 异常恢复方法

查看 worktree list，进入已有目录验证，不强制重复检出。

## 11. 实验验收清单

- [ ] 两个目录同时存在，develop 的上游为 origin/develop。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：~/project/book-flow-lab/main/。目标：两个目录同时存在，develop 的上游为 origin/develop。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

为何不把路径写成 ./develop？

## 14. 参考答案

那会在主树里面创建嵌套目录，改变后续相对路径。

## 15. 实验总结

指定起点与选择落盘目录是两件事。

## 16. 下一节学习内容

[LAB-006 · 拿证据证明共享与隔离](006-isolation.md)
