# LAB-028｜用三棵工作树隔离任务再合并

[全部 29 课](README.md) · 上一步：[LAB-027 · 三个智能体共享一个目录](027-shared.md)

## 1. 实验基本信息

LAB-028｜基础：需配对四个目录和分支。macOS 终端手做，准备约 5 分钟，操作约 25 分钟。先让三份改动同时停在暂存区，再逐份提交、在本地验证分支组合。不往正式分支合并，不发布。

## 2. 学习目标

1. 在任何人提交之前，证明三份暂存内容互不混入。
2. 在 `control/` 单独创建 `verify`，按 A、B、C 顺序合并，比较三组已提交内容和磁盘状态。

## 3. 实验前置条件

需要 macOS、Git 2.31+、可创建临时目录的权限和含 `labs/agent-modes.sh` 的教程仓库。手做无需网络、账号或智能体。可先读 [LAB-006](006-isolation.md)。旧沙盒不是前提；若有前两课的树标识与状态记录，可用于对照。

## 4. 实验开始前的状态

在 macOS 终端的教程仓库根目录检查：

```bash
pwd
git rev-parse --show-toplevel
git --version
ls labs/agent-modes.sh
```

前两项应指向同一教程根，版本达标，能列出脚本。否则停下确认入口。本轮只有以下分工，路径相对**本次新临时根**，不动同名旧目录或教程仓库文件。

| 执行者 | 目录 | 起始分支 | 唯一写入任务 |
|---|---|---|---|
| A | `a/` | `task/a` | `books.txt` 一行 `books` |
| B | `b/` | `task/b` | `readers.txt` 一行 `readers` |
| C | `c/` | `task/c` | `loans.txt` 一行 `loans` |
| 人工总控 | `control/` | `seed` | 新建 `verify`，只在该分支集成 |

## 5. 相关概念与工作原理

关联工作树（Linked Worktree）是同一仓库的另一个工作目录。它们共享提交历史和分支引用，各有自己的文件、当前检出位置（`HEAD`）和暂存区（Index，下一次普通提交的候选快照）。所以总控能按分支名合并已提交的成果，却不会顺手提交 A 刚暂存的文件。

## 6. 实验操作步骤

### 6.1 步骤 1：用一扇终端窗口认清四棵树

在 macOS 终端的教程仓库根目录运行：

```bash
bash labs/agent-modes.sh prepare
```

`prepare` 新建独立临时根并打印绝对路径。保留此窗口，另在教程根开 macOS 终端，把 `新根绝对路径` 换成该路径并保留引号：

```bash
cd "新根绝对路径"
```

`cd` 失败就停。下文手工操作一直留在这个**新临时根**，`git -C a` 表示只让本条 Git 命令在 `a/` 执行，不改变终端位置。先在 macOS 终端新临时根查登记：

```bash
pwd
git -C control worktree list
git -C control branch --list verify
```

确认是本轮路径，列表四行与第 4 章逐一配对，起始提交相同，`verify` 查询成功且为空。`solo/` 和 `shared/` 属于其他仓库，不在这四行中。

在 macOS 终端新临时根逐树只读核对：

```bash
for d in control a b c; do
  printf '%s\n' "$d"
  git -C "$d" status --short --branch
  git -C "$d" rev-parse HEAD
  git -C "$d" remote
  git -C "$d" rev-parse --path-format=absolute --git-common-dir
  git -C "$d" rev-parse --path-format=absolute --git-path index
  ls -A "$d"
  cat "$d/title.txt"
done
```

`for` 依次把四个目录名交给变量 `d`，`"$d"` 取当前值。每树短状态只有分支行，完整起点相同，远端列表空。`--path-format=absolute` 输出绝对路径：公共目录 `--git-common-dir` 相同，`--git-path index` 的四条完整路径各异。每树含隐藏项只有 `.git` 和 `title.txt`，标题一行「书屿」。记下起点及相等关系，任一项不符都停下。

### 6.2 步骤 2：三方都暂存，谁也不提交

> [!CAUTION]
> `>` 会覆盖文件。仅在 6.1 核准的新临时根执行下面的相对路径写入，三个目标必须都不存在。切勿在教程根、任务树内或任何其他目录照抄。每条成功才做下一条。

在 macOS 终端新临时根，由一人依次扮演 A、B、C。`printf` 写单词及一个换行。写文件时要带子目录，`add --` 后的路径则相对 `-C` 指定的目录。

```bash
printf '%s\n' books > a/books.txt
git -C a add -- books.txt
printf '%s\n' readers > b/readers.txt
git -C b add -- readers.txt
printf '%s\n' loans > c/loans.txt
git -C c add -- loans.txt
```

现在不要提交。三人都停在这里，才能排除「别人已经提交，所以我看不到他的暂存项」的解释。

### 6.3 步骤 3：核对四份暂存区

在 macOS 终端新临时根完整比较，不限定文件名：

```bash
for d in a b c control; do
  printf '%s\n' "$d"
  git -C "$d" status --short --branch
  git -C "$d" diff --cached
  git -C "$d" diff --cached --check
done
```

`--cached` 把各自暂存区与各自 `HEAD` 比较。A、B、C 的状态第一列各有一个 `A`，对应第 4 章唯一文件，新增内容分别为 `+books`、`+readers`、`+loans`，没有缺少末尾换行的提示。`control` 只有 `## seed` 且无差异。每次 `--check` 空白检查都应成功且无输出。逐树记录，再批准提交；不要只看循环最后一行。

### 6.4 步骤 4：逐份保存并交接

在 macOS 终端新临时根，按 A、B、C 顺序逐行执行。`commit -m` 保存该树暂存内容并指定说明。每行后应报告正确分支和一个新文件，不符立即停。

```bash
git -C a commit -m 'Add books'
git -C b commit -m 'Add readers'
git -C c commit -m 'Add loans'
```

在 macOS 终端新临时根，复核每份最新提交和剩余状态：

```bash
for d in a b c; do
  git -C "$d" rev-parse HEAD^
  git -C "$d" show --oneline --name-status HEAD
  git -C "$d" status --short --branch
done
git -C control worktree list
git -C control status --short --branch
```

`HEAD^` 指最新提交的第一父提交。三次查询都应得到 6.1 的同一起点。`show` 列短号、说明和文件变动。每份只新增自己的一项，三方均无剩余改动。对照登记列表记录三条分支的新短号，确认 `control/` 仍在原始 `seed` 且干净。交接后冻结三条任务分支。

### 6.5 步骤 5：总控另建验证分支

在 macOS 终端新临时根，由总控让 `control/` 从 `seed` 新建并切到 `verify`，`-c` 表示创建：

```bash
git -C control switch -c verify seed
```

在 macOS 终端新临时根核对当前分支和两端：

```bash
git -C control status --short --branch
git -C control rev-parse HEAD seed
```

应只有 `## verify`，两个提交号都等于 6.1 起点。未切换成功不可合并。

### 6.6 步骤 6：逐个合并，每次停下核对

在 macOS 终端新临时根，先由总控只合 A：

```bash
git -C control merge --no-ff --no-edit task/a
```

`--no-ff` 要求即便可以直接前移分支也留下合并提交，`--no-edit` 接受默认说明。成功后在 macOS 终端新临时根复查：

```bash
git -C control log -1 --oneline --parents
git -C control ls-tree --name-only HEAD
git -C control status --short --branch
```

`-1 --parents` 显示最新提交及父提交。第一父提交是合并前的 `verify`，第二个应对应本次任务短号。`ls-tree` 列已提交文件；状态只应有 `## verify`。

1. A 通过：只有标题和图书。记下合并短号。
2. 在同一位置把合并命令末尾的 `task/a` 换成 `task/b` 执行一次，重复三条复查。应只多出读者文件。
3. B 通过后再换成 `task/c` 合并并复查。应只多出借阅文件。任一步冲突或文件不符就停止，不继续合下一项。

### 6.7 步骤 7：区分树标识、历史和磁盘

在 macOS 终端新临时根检查最终结果：

```bash
git -C control log --first-parent --oneline seed..verify
git -C control rev-parse seed 'HEAD^{tree}'
cat control/books.txt control/readers.txt control/loans.txt control/title.txt
git -C control status --short --branch
```

`seed..verify` 限定验证分支新增的历史，`--first-parent` 沿集成主线回看，应从新到旧看到 C、B、A 三次合并。`seed` 仍是旧起点，第二个标识是最终已提交目录快照。文件依次读出 `books`、`readers`、`loans`、`书屿`，`verify` 干净。与前两课笔记比完整树标识，不拿本轮新建但没操作过的 `solo/`、`shared/` 作成品。

## 7. 真实项目案例

[三组实验记录](../cases/agent-modes.md)里，A（图书）提交 `4417c07`、B（读者）提交 `cd06b6f`、C（借阅）提交 `a86d518`，总控在 `verify` 完成三次合并。三组最终 `HEAD` 树短号均为 `0251675`，但共享组还有未暂存标题。不同提交号可以对应相同树；这组记录不衡量速度。

## 8. 不同方案对比

| 模式 | 提交前要核对什么 | 留下的差别 |
|---|---|---|
| 单人顺序 | 上轮是否结束 | 三次独立提交 |
| 三人共享 | 同一暂存区和文件是否被别人改过 | 案例中有混合提交和未暂存标题 |
| 三树隔离 | 路径、分支、各自暂存区 | 另需逐项集成，仍可能发生内容冲突 |

## 9. 常见问题与解决方法

| 现象 | 可能原因与只读诊断 | 恢复与复查 |
|---|---|---|
| 三个暂存区看起来都叫 `index` | 可能只看了末段；重查 6.1 绝对路径 | 完整路径必须各异，否则先纠正入口再核对 |
| `Already up to date.`（已是最新） | 可能重复合并；查 6.6 父提交和 6.7 主线 | 已合入就记录原结果，证据不足暂停 |
| `CONFLICT`（合并冲突） | 起点或文件范围可能不同；查 6.6 状态和 6.4 交接清单 | 停止后续合并，保留现场交人工核对 |

## 10. 异常恢复方法

冻结所有角色。先按 6.1 查路径，再按 6.3、6.4 和 6.7 判断已暂存、已提交、已合并到哪一步。只从最后能确认的状态继续；已有 `verify` 不重复创建。状态不明或冲突时不强制切换、不重置。保留原目录，回教程根另做 `prepare`，重新核对四树起点即可重练。

## 11. 实验验收清单

- [ ] 留有提交前四树同一时点的记录：公共目录相同，暂存区不同，三份各一项，总控为空。
- [ ] 三次单文件提交、三次合并、四行内容均正确，`seed` 未前移，`verify` 干净。
- [ ] 按环境、预期、实际、脱敏证据和结论记录；区分本人复现、案例与模拟，未测项标待验证。

## 12. AI 辅助操作提示词

另起新沙盒后，可在 Paseo 分别接入三棵**已有**工作树。按第 4 章给每个智能体单独替换角色、目录、分支和文件；不要把手工总控使用的父目录交给开发者。无法确认入口时只让它解释脱敏结果。

```text
你是 LAB-028 开发者 <角色>，只在 <新根>/<目录>，期望分支 <分支>，目标文件 <文件>。
本轮只读核对路径、分支、HEAD、公共目录与 index 路径、远端、标题和状态。
应无远端、干净、仅有一行书屿的 title.txt。报告给本机总控比较起点及路径关系。
禁止写入、暂存、提交、合并、切分支、进入其他树、联网或委派。
有差异立即停止。按预期、实际、证据、未测项回复，公开前脱敏，等待授权。
```

人按 6.1 独立复核。再依[分阶段提示词](../prompts/agent-modes.md)分别授权创建与暂存，三人都停在 6.3；复核完三份差异才逐一批准提交。集成仍由人执行。若缺前两组记录，可在 macOS 终端**教程仓库根目录**单独运行：

```bash
bash labs/agent-modes.sh replay
```

`replay` 在另一新根自动模拟并比对三组，不是智能体实测，也不会补齐你这次缺失的中间证据。失败保留输出，单列为未通过。

## 13. 独立练习

纸上判断：A、B 暂存区不同，但两人都改了同一个标题的同一行。能否只凭 6.3 宣布可以无冲突集成？给出停止点。

## 14. 参考答案

不能。本课标题不在授权范围，6.3 就应停止并报告。即使另行获准，独立暂存也不保证合并时能自动决定保留哪个值。

## 15. 实验总结

在三方都未提交时检查暂存区，才能直接看到隔离。合并后再查历史、树标识和状态，才能分别回答「怎么交付」「保存了什么」「还剩什么」。

## 16. 下一节学习内容

保留四树与分支配对记录，进入 [LAB-029 · Paseo 原生建树与接入已有目录](029-native-worktree.md)，不必删除本轮目录。
