# LAB-006｜拿证据证明共享与隔离

[全部 50 课](README.md) · 上一步：[LAB-005 · 从 main 建立平级 develop](005-add-worktree.md)

## 1. 实验基本信息

位置：~/project/book-flow-lab/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

拿证据证明共享与隔离。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

两个工作树已创建，尚未修改文件。

## 4. 实验开始前的状态

先写下你预期相同和不同的路径。

## 5. 相关概念与工作原理

HEAD 表示当前检出的提交或分支；Index 是下一次提交的候选快照。共享对象库不等于共享暂存区。

## 6. 实验操作步骤

**Mac 终端从任意目录进入容器**（005 最后在 `main/`，本课要同时看到两个平级目录）：

```bash
cd ~/project/book-flow-lab
```

成功后在容器核对 `pwd`，末尾应为 `/project/book-flow-lab`；以下只读。`ls -ld` 看条目自身的类型，`-C` 分别让 Git 到两棵树查询。

```bash
pwd
ls -ld main/.git develop/.git
git -C main worktree list
git -C main status -sb
git -C develop status -sb
git -C main rev-parse --path-format=absolute --git-common-dir
git -C develop rev-parse --path-format=absolute --git-common-dir
```

- `main/.git` 是目录（首字符 `d`），`develop/.git` 是文件（首字符 `-`），指向该工作树的元数据。不要删除或随意移动 `main/`。
- 工作树列表至少应包含 `main/ [main]` 和 `develop/ [develop]`。本项目另有 `docs-git-worktree/ [docs/git-worktree]`，初学者不用额外创建。
- 两次状态分别显示 `main...origin/main`、`develop...origin/develop`，新建后没有改动文件。两次公共目录都以 `/main/.git` 结尾。如不一致，先确认没有重复克隆。
- 分支引用、提交对象和默认仓库配置共享；当前分支指针 HEAD、暂存区和工作文件独立。一个目录保存文件不会自动修改另一个目录，但合并时仍可能发生冲突。

执行目录：`~/project/book-flow-lab/`。列出两个暂存区的位置与各自 HEAD 指向：

```bash
git -C main rev-parse --path-format=absolute --git-path index
git -C develop rev-parse --path-format=absolute --git-path index
git -C main symbolic-ref --short HEAD
git -C develop symbolic-ref --short HEAD
```

`symbolic-ref` 读取 HEAD 所指分支，依次应为 `main`、`develop`。`--git-path index` 解析实际路径，不假定元数据目录与分支同名；`--short` 去掉引用前缀。后面的 LAB-009 再用一次真实暂存验证。

## 7. 真实项目案例

正式项目四个工作树共用 main/.git，各有自己的 index。

## 8. 不同方案对比

只对比文件内容不能证明共享对象库：两个独立克隆也可能内容完全相同。

## 9. 常见问题与解决方法

容器里直接运行 Git 可能提示 not a git repository。

## 10. 异常恢复方法

进入对应工作树，或保留容器位置用 -C 指定子目录。切勿为消除报错在容器初始化新仓库。

## 11. 实验验收清单

- [ ] 两个公共目录完全相同，两个 index 路径不同，HEAD 分别指向 main 和 develop。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：~/project/book-flow-lab/。目标：两个公共目录完全相同，两个 index 路径不同，HEAD 分别指向 main 和 develop。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

另一个工作树里能看到新提交对象，文件会自动变化吗？

## 14. 参考答案

不会。该工作树的分支和检出内容没有因此前进。

## 15. 实验总结

判断共享关系看公共目录，判断暂存隔离看 index。

## 16. 下一节学习内容

把两组「路径 → 分支 → 公共目录」留在本机，作为下一课的对照。使用桌面端先看 [Paseo 准备](../docs/getting-started/Paseo.md)；不用 AI 也可按 [LAB-007 · 在 Paseo 接入已有工作树](007-paseo.md) 的终端路线核对。
