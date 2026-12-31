# LAB-009｜用两份文件观察工作目录、Index 和 HEAD

[全部 50 课](README.md) · 上一步：[LAB-008 · 把图书需求拆成可验收的任务](008-issue.md)

## 1. 实验基本信息

位置：~/project/book-flow-lab/docs-book/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

用两份文件观察工作目录、Index 和 HEAD。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

当前分支 docs/book，干净，两个目标文件原先不存在。

## 4. 实验开始前的状态

先记录 develop 与 docs/book 的起点。

## 5. 相关概念与工作原理

磁盘上保存的内容、下次准备提交的 Index、上次已提交的 HEAD 是三个不同的快照。

## 6. 实验操作步骤

### 先确定谁来写

用 008 已验证的 `docs-book/` 终端。每组命令执行目录均为 `~/project/book-flow-lab/docs-book/`。先由你检查：

```bash
pwd
git rev-parse --show-toplevel
git rev-parse HEAD develop
git status -sb -uall
ls -la
```

前两个路径相同且正确，两个提交都等于 008 起点，状态只有 `## docs/book`。`ls -la` 连隐藏项也列出；按 001～008 默认路线，此时连 `docs`、`examples` 目录都没有。

> [!CAUTION]
> 任一目标条目已存在（包括指向别处的软链接），或其他人仍在写，就停下查明情况。中断后已写完的文件直接验收，不重跑创建命令。

**写入二选一**：默认由你执行下一块。若用 AI，在已核实的 `docs-book/` 工作区发[开发指令第 3 节](../prompts/handbook.md)，只发该节，替换所有者和子编号，附 008 的起点与正文，要求 HEAD 不符立即停、只报告不暂存。等它停笔，跳过下面的写入块；不要再让第二个人写。

```bash
mkdir docs examples
(set -C; printf '%s\n' '必填：书号、书名' > docs/book.md)
(set -C; printf '%s\n' 'B001,算法入门' > examples/book.txt)
```

`mkdir` 新建两目录。逐行执行，失败不继续；括号里的 `set -C` 防止重定向 `>` 覆盖普通文件，`printf` 写一行并换行。两条路线都由你在 `docs-book/` 读回：

```bash
git status --short -uall
ls -ld docs examples docs/book.md examples/book.txt
wc -l docs/book.md examples/book.txt
git diff --no-index -- /dev/null docs/book.md
echo $?
git diff --no-index -- /dev/null examples/book.txt
echo $?
```

应只有两条 `??`，两个目录首字符为 `d`、两个普通文件为 `-`，`wc -l` 各为 1。核对两段差异和上方文字完全一致，才由人逐个暂存。`-uall` 展开未跟踪文件。未跟踪文件不在普通 diff 中；`--no-index` 直接比较两个路径，`/dev/null` 当空输入。紧接着的 `$?` 为 1 表示发现差异，不等同命令故障；大于 1 要停下。命令显示分页时按 q 退出。

### 逐个暂存，不用全选

```bash
git add -- docs/book.md
git status --short -uall
git diff
git diff --cached
git diff HEAD
git -C ../develop status -sb
```

`--` 后是路径。短状态左列表示 Index 对 HEAD，右列表示工作目录对 Index。`A ` 是已暂存新增，`??` 是未跟踪，`AM` 表示暂存新增后又改了磁盘内容。普通 diff 比较工作目录与 Index；`--cached` 比较 Index 与 HEAD；`diff HEAD` 看相对上次提交的已跟踪总变化。此时第一份出现在后两种，第二份尚未入比较，develop 不应出现它们。

```bash
git add -- examples/book.txt
git status --short -uall
git diff --cached --check
git diff --cached
git diff --cached --stat
git ls-files --stage
git ls-tree -r --name-only HEAD
git cat-file -p :docs/book.md
```

`--check` 成功时无输出，仅作空白等检查，不验证内容；`--stat` 应为两文件各加一行。`ls-files --stage` 列暂存项、模式及对象号；`ls-tree -r` 递归列出上次提交，尚无这两份文件。冒号表示从 Index 取内容。

## 7. 真实项目案例

本项目开发树的工作文件/Index/HEAD 文件数从 5/3/3 → 5/4/3 → 5/5/3，提交后 5/5/5。练习对比增量，不要求相同总数。

## 8. 不同方案对比

精确路径便于审核；一次性全选可能把本机配置或无关修改加入。

## 9. 常见问题与解决方法

普通 diff 空不代表没有未跟踪或已暂存文件，要一起读 status。

## 10. 异常恢复方法

仅在 `docs-book/` 误暂存这次新增的示例、确认 `git diff -- examples/book.txt` 为空且已在仓库外保存并核对相同内容时，`git restore --staged -- examples/book.txt` 只还原该路径的 Index，磁盘文件仍在；核实后重新精确暂存。

## 11. 实验验收清单

- [ ] 两行状态均为暂存新增，暂存差异为 2 文件 +2，develop 仍干净。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：~/project/book-flow-lab/docs-book/。目标：两行状态均为暂存新增，暂存差异为 2 文件 +2，develop 仍干净。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

暂存后又改书名而未再 add，提交哪一版？

## 14. 参考答案

提交暂存时的版本。比较两种 diff，再决定是否更新暂存区。

## 15. 实验总结

提交之前先检查候选快照。

## 16. 下一节学习内容

保留这两条已暂存的 `A` 和 008 子编号，不再编辑、不提前提交。下一步 [LAB-010 · 保护提交身份，创建并推送原子提交](010-publish.md)
