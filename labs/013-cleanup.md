# LAB-013｜关闭子任务，区分四个清理对象

[全部 50 课](README.md) · 上一步：[LAB-012 · 从远端合并到本地快进](012-sync.md)

## 1. 实验基本信息

位置：练习库网页与 ~/project/book-flow-lab/develop/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

关闭子任务，区分四个清理对象。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已验收 012 合并结果。**默认保留所有树和分支**，不影响 014。只有获准关闭本人练习子任务才做第 1 步；全程只读者跳过第 1 步，做第 2 步和文末交接查询即可，不改任何状态。

## 4. 实验开始前的状态

记录集成分支和来源分支完整 ID，不以名称代替。

## 5. 相关概念与工作原理

任务状态、远端分支、远程跟踪引用、本地分支、工作树和 Paseo 工作区各自有状态。

## 6. 实验操作步骤

1. `Issues → 008 的子任务` 核对标题和编号。已关闭就查证据，不重复评论。仍开放且获准时按实际证据勾选三项。评论写明 PR 号、开发和集成提交、验证结果和遗留项，点 `Comment`。用 `Close issue` 或 `Close as completed` 关闭并确认子页显示 `Closed`，刷新父任务。只改看板 `Done` 不一定关闭 Issue。只有该子任务时应为 1/1，保留父任务。
2. 在 Mac 终端 `~/project/book-flow-lab/develop/` 先查本地现场。已经清理过或不确定任务树是否存在时，不要直接进入旧路径。

```bash
pwd
git status -sb
git remote -v
git branch --merged develop
git worktree list
```

确认是个人练习库的 `develop/ [develop]`、无变更，读写地址均正确。任务树已移除就跳到交接查询。若要清理，`worktree list` 必须把 `../docs-book` 配给 `docs/book`，`--merged` 列出的已集成分支中必须有 `docs/book`。仅在配对正确时，仍从 `develop/` 查完整 ID 和待清理树：

```bash
git rev-parse HEAD refs/heads/docs/book
git ls-remote --heads origin refs/heads/docs/book refs/heads/develop
git -C ../docs-book status --short --ignored -uall
ls -laR ../docs-book
```

`HEAD` 和服务器 `develop` 须为 012 合并 ID；记录 `docs/book` 的完整 ID 用于恢复，须为 011 已审来源 ID，云端任务分支若还在也必须一致。`--ignored` 连被忽略的本地资料也检查，`status` 必须成功且无输出。`ls -laR` 递归列出实际目录（含隐藏项和空目录），逐项确认没有独有资料，不分享原始清单。若用 Squash 或 Rebase 导致不满足祖先条件，就保留分支和目录。

### 可选：删除远端任务分支和过期跟踪引用

> [!CAUTION]
> 以下仅清理自己的练习任务，获得授权再做。先停下任务 Agent 和进程，保存对话并关闭任务终端；将需要保留的资料复制到容器外并逐项打开验证。确认合并提交仍保留来源历史，无其他使用者、未保存内容或依赖该分支的 PR。任一项不明就停。绝不删除 main/、.git 或其他任务树。

3. 核实本人练习库的 011 PR 仍为 `Merged`、来源为 `docs/book`，重查服务器 ID 后，`PR → Conversation → Delete branch` 只删远端任务分支；若已经自动删除，跳过。`Restore branch` 如可用可恢复该远端分支，不能恢复本地未提交文件。
4. 执行目录仍为 `~/project/book-flow-lab/develop/`：

```bash
git branch -r
git remote prune origin --dry-run
git branch -vv
```

`--dry-run` 只预演。若只预告 `origin/docs/book`，重查第 2 步，确认远端已无任务分支，在 `develop/` 用 `git rev-parse refs/remotes/origin/docs/book` 核实本地跟踪引用仍是已审 ID，获准后只在 `develop/` 执行 `git branch -dr origin/docs/book`（`-r` 限本地远程跟踪引用，不批量清理其他分支），再查 `git branch -vv`。预演无输出且跟踪引用已消失则跳过。`gone` 是上游引用消失，`+` 表示另一棵树占用此分支，`*` 是当前分支。

5. Paseo 工作区单独记录，不要求归档。归档与移除树的联动尚未在本案例验证。不确定选项会删除什么就取消，保留环境。如果工具已移除工作树，重新列出状态，不重复操作。

### 可选：用 Git 清理练习树（本地隔离演练，非原项目执行记录）

> [!WARNING]
> 下面会删除整个 docs-book/ 目录。回到 develop/，重新做第 2 步检查；只有目标路径、提交、干净状态都确认且不再需要此目录时才逐条执行。不要使用强制参数。

```bash
git worktree remove ../docs-book
git worktree list
```

仅当登记只少了这一棵、已另获本地删分支授权且 `develop` 与来源 ID 未变，才在 `develop/` 继续：

```bash
git branch -d docs/book
git branch -vv
```

先解除占用，再用小写 `-d` 删除已集成的本地分支。每一步出错立即停止。

### 交接查询：无论是否清理都要看

Mac 终端，在 `~/project/book-flow-lab/develop/` 只读核对两个长期分支：

```bash
git status -sb
git -C ../main status -sb
git rev-parse HEAD origin/develop refs/heads/main
git ls-remote --heads origin refs/heads/develop refs/heads/main
git ls-tree -r --name-only HEAD
git ls-tree -r --name-only refs/heads/main
```

两棵树都应干净。前三个 ID 中前两个和服务器 `develop` 均为 012 合并提交；第三个与服务器 `main` 都仍是 002 的 README 提交。`ls-tree` 列提交内文件：默认路线 `develop` 是 `README.md` 加 `docs/book.md`、`examples/book.txt`，`main` 仍只有 README。**两边都没有教材的 `AGENTS.md`、`labs/` 或书屿源码**，这不是同步失败。

## 7. 真实项目案例

正式项目删除远端后仍有四个工作树；之后出现 gone。没有证据确认那一次清理由哪个进程执行。

## 8. 不同方案对比

保留分支仅移除干净树也可以；想继续开发就两者都留。

## 9. 常见问题与解决方法

提示分支仍被使用，返回 worktree list 查真实目录；不要用大写强删。

## 10. 异常恢复方法

仅在确需恢复且获准后，在 `develop/` 复查登记、分支与 `ls -A ..`，确认目录未占用、没有旧登记。用 011 记录的完整来源 ID 替换「完整提交ID」，先用 `git show --stat 完整提交ID` 核对原版本。分支也已移除时，可在 `develop/` 用 `git worktree add -b docs/book ../docs-book 完整提交ID` 恢复已提交版本；若分支仍在、未被占用且仍指向记录 ID，则不用 `-b`，改用 `git worktree add ../docs-book docs/book`。

## 11. 实验验收清单

- [ ] 做了关闭操作时，子页为 `Closed` 且正式父列表进度更新；只读者标未执行。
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

基础篇结束。先[对照案例](../cases/issue-3.md)核对[验收表](../docs/field-guide/verification.md)。确认 `develop` 已同步后，保留两棵长期树、完整合并 ID 和验收记录。另开[完整教材仓库](../docs/field-guide/materials.md)读契约，不把教材克隆进练习库。继续 [LAB-014 · 把图书馆拆成可并行的任务](014-task-design.md)。不必恢复已清理的 `docs-book/`。
