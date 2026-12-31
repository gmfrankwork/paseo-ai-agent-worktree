# LAB-008｜把图书需求拆成可验收的任务

[全部 50 课](README.md) · 上一步：[LAB-007 · 在 Paseo 接入已有工作树](007-paseo.md)

## 1. 实验基本信息

位置：GitHub 练习库、main/ 和 Paseo。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

把图书需求拆成可验收的任务。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已核对两棵树；练习库启用 Issues，develop 干净且无其他人推送。

## 4. 实验开始前的状态

打开自己的 `book-flow-lab → Issues`，按下文两个标题分别查开放及已关闭记录。已创建就核实关系并记下编号，不重复提交。看不到 Issues 时先确认账号、仓库和权限；未启用请所有者处理。只做草案不能当作已有真实编号。

## 5. 相关概念与工作原理

任务（Issue）是 GitHub 上带编号的问题或需求。父任务描述结果，子任务分配独立交付物。负责人和标签用来分工与检索，Type 是分类，Milestone 是阶段目标，Project 是跨任务视图。它们都不是 Git 分支。

## 6. 实验操作步骤

1. 练习库 → `Issues → New issue`，选空白表单，标题「整理图书管理需求」，正文写“读者能找到书目字段及示例”。创建后记下父编号。
2. 父任务底部 `Create sub-issue` 建「记录书目字段」。正文复制下方内容。若没有入口，先检查权限与仓库设置；单独建 Issue 加父任务链接仅作替代，不能算正式父子关系。

```markdown
目标：用一行中文定义必填字段，再给一行不含读者信息的示例。
范围：只新增 docs/book.md、examples/book.txt，不实现接口。
- [ ] 两个文件各一行，字段顺序一致
- [ ] 差异仅限这两个新文件
- [ ] 合并后在 develop 验证
```

3. 子任务右栏 `Assignees → assign yourself`、`Labels → documentation`，可用时选 `Type → Task`。不要默认继承父属性。若可用，按 `Todo → In progress` 标记开工。没有这些状态的界面用普通评论记录进度即可。记下实际子编号，后文的 `#N` 一律换成它。
4. 回到 007 核验过的 `main/` 终端（不用 Paseo 就在 `~/project/book-flow-lab/main/` 开系统终端）。先查位置、远端、两棵树和容器目录：

```bash
pwd
git remote -v
git worktree list
git status -sb
git -C ../develop status -sb
ls -A ..
```

只在 `origin` 属于本人练习库、分支分别是 `main`、`develop`，无文件变更行，且没有 `docs-book/` 条目或登记时继续。仍在 `main/`，取回远端记录（Fetch 更新共享跟踪引用，不改 `develop` 工作文件）：

```bash
git fetch origin
```

成功后在 `main/` 检查本地和跟踪分支、起点及服务器当前指向：

```bash
git branch -a
git rev-list --left-right --count develop...origin/develop
git rev-parse develop
git ls-remote --heads origin refs/heads/develop refs/heads/docs/book
```

`...` 选出仅一边有的提交，`--left-right --count` 分别数左边、右边，须为 `0 0`。本地和远端都不能已有 `docs/book`；最后应只返回 `develop` 一行，完整 ID 与上一条相同。记下这个起点，任一不符就停。

5. 执行目录仍为 `~/project/book-flow-lab/main/`，检查都通过才创建。即使人在 main，也要显式指定起点 develop。

```bash
git worktree add -b docs/book ../docs-book develop
```

成功后在 `main/` 复查；应只有 `docs/book` 分支标题，完整 ID 等于刚才的起点，计数 `0 0`。

```bash
git -C ../docs-book status -sb
git -C ../docs-book rev-parse HEAD
git rev-list --left-right --count develop...docs/book
```

6. 用 Paseo 时选同一项目 → 新建工作区 → 已有 worktree → `docs/book`，按 [007](007-paseo.md) 核验启动路径 `docs-book/`、分支 `docs/book` 和公共目录，提示词也换成这对。否则直接在 `docs-book/` 开系统终端检查。此时不发建树或写文件指令；[指令集](../prompts/handbook.md)第 1、2 节针对建树前的 `main/`，不要在新树重做。

## 7. 真实项目案例

正式 [父任务 #2](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/2) 下的 [#3](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/3) 没有自动继承负责人、类型和标签。

## 8. 不同方案对比

文字提及形成引用；正式子任务才进入 Sub-issues 统计。

## 9. 常见问题与解决方法

计数非零：先确认远端、工作树及本地独有提交，再决定同步方式。

## 10. 异常恢复方法

若分支已存在，查看 worktree list 找已有配对；不得重建、重置或删除未知目录。

## 11. 实验验收清单

- [ ] 子任务出现在父列表，打开子页能回到父任务；普通引用单列为替代。`docs/book` 起点与 `develop` 相同，记录终端入口；使用 Paseo 时另验工作区绑定。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：GitHub 练习库、main/ 和 Paseo。目标：子任务出现在父列表，docs/book 起点与 develop 相同，工作区绑定 docs-book/。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

两名 Agent 各写一个文件，还能共用同一树并独立提交吗？

## 14. 参考答案

共用 Index 可能混入彼此的变更。独立交付应独立分支与树，共用文件指定单一负责人。

## 15. 实验总结

任务约束要落到分支起点和文件清单。

## 16. 下一节学习内容

把子编号、正文、起点和 `docs-book/` 终端交给唯一写入者：[LAB-009 · 用两份文件观察工作目录、Index 和 HEAD](009-index.md)
