# 教材放哪儿？别把第 004 课的练习库当成教材

[新手入口](../../START_HERE.md) · [环境准备](../getting-started/README.md) · [完整课表](../../labs/README.md)

只看网页、做前几课不用下载。第 004 课克隆的是**你自己**的 `book-flow-lab`。如果后面看到“在教程库根目录执行”，要换到**本项目的完整副本**。前者没有检查脚本是正常的，不要往里面补拷几个文件。

```text
~/project/                         普通目录，以下是建议布局
├── book-flow-lab/                 个人练习容器
│   ├── main/                      自己的 Git 主工作树
│   ├── develop/                   自己的集成工作树
│   └── docs-book/                 第 008 课才建立，可能已按第 013 课移除
└── course-materials/              另一个普通目录
    └── paseo-ai-agent-worktree/   教材根，含 labs/、scripts/、tools/ 和 Git 历史
```

## A. 有网络：只需克隆教材一次

在 macOS 终端的 Bash 中，从任意目录开始。先按 [004 第 6 节](../../labs/004-clone.md) 检查或准备普通目录 `~/project`，到检查上级路径为止，不创建个人练习库。`git -C "$HOME/project" rev-parse --show-toplevel` 必须明确报 `not a git repository`，不能输出上级工作项目路径。没有 Git？先看 [Git 准备](../getting-started/Git.md)。下面 `-p` 只补齐缺失的上层目录，`&&` 表示前一步成功才继续。每一步遇到失败都停下。

```bash
mkdir -p "$HOME/project/course-materials" && cd "$HOME/project/course-materials"
```

在刚进入的 `~/project/course-materials/` 中，先用 `pwd -P` 和 `ls -a` 确认位置，再用 `git rev-parse --show-toplevel` 复查此处仍不属于仓库。路径异常、有不明链接或出现 Git 根路径都应停止。**若已有 `paseo-ai-agent-worktree`，不要覆盖或重新克隆**，先核实来源，再做 C 节。首次获取时才执行：

```bash
git clone -b main https://github.com/gmfrankwork/paseo-ai-agent-worktree.git paseo-ai-agent-worktree
```

`-b main` 选择正式版入口，最后一个参数是新目录。不要加浅克隆选项，结业要读取旧标签。这个公开地址通常不需要账号凭据。若看到认证提示，先取消并核对 URL 和网络。成功后，在同一个 `course-materials/` 目录执行 `cd paseo-ai-agent-worktree`，再做 C 节。

## B. 已有离线材料：只选一条路

- **HTML** 用于读课文。**ZIP** 可看源码、在解压根目录跑独立重放脚本，但没有 Git 历史；要求 `git rev-parse`、`git archive` 的操作不能用 ZIP 代替，也不要用 `git init` 伪造历史。
- **Git Bundle**：从 [v1.0.0 发布页](https://github.com/gmfrankwork/paseo-ai-agent-worktree/releases/tag/v1.0.0) 取得 `Paseo-Practice-v1.0.0.bundle` 与 `SHA256SUMS.txt`，转到离线机器。它是当时的 50 课版本，不含之后的教学修订。**按你手上的同一版课文做完一轮**。只读新版指引时也可以把旧版当作脚本和旧应用来源，别混用两版的步骤号。

在保存 Bundle 的下载目录打开 Bash，用 `pwd` 确认入口。在 macOS 运行 `shasum -a 256 Paseo-Practice-v1.0.0.bundle`，与清单同名行核对，完全一致且 `paseo-practice` 不存在才继续：

```bash
git clone -b main Paseo-Practice-v1.0.0.bundle paseo-practice && cd paseo-practice
```

在刚进入的 `paseo-practice/` 根执行 `git fetch origin --tags` 读取下载文件的标签。这个 `origin` 是本地文件，历史已脱敏，提交号不能与 GitHub 的正式 PR 硬比。以下把此目录当作教材根。

## C. 验收入口：每次换终端都可重查

在 **A 或 B 得到的教材根目录**打开 Bash。以下只读，先检查来源；链接含凭据时不要复制或分享。

```bash
pwd -P
git rev-parse --show-toplevel
git remote get-url origin
git status -sb -uall
git ls-files --error-unmatch labs/026-solo.md labs/agent-modes.sh scripts/check_course.py tools/plan.json
git rev-parse --verify 'v0.3.0^{commit}'
```

1. 前两行是同一物理目录。第三项是上面的正式仓库地址或本地 Bundle，**不是**个人 `book-flow-lab`。
2. 状态只有分支行；若看见修改，保留原现场，不执行重置。另取空闲新路径重做 A 或 B。
3. `--error-unmatch` 要求四个教材文件都在版本记录里。`--verify` 应返回一个完整旧提交号；只查不切换。若缺标签，先查是否用了 ZIP、浅克隆或错误仓库。

## D. 接着回到哪？

| 接下来 | 从哪开始 | 真正动手的位置 |
|---|---|---|
| [026～028 对照](../../labs/026-solo.md)、[030～035 故障与恢复](../../labs/030-same-line.md) | 教材根看脚本、运行 `prepare` | 每课新建的沙盒。保存本次实际路径；不要复用上次的目录或变量。 |
| [029 建树对照](../../labs/029-native-worktree.md) | 切回自己的 `book-flow-lab/main/` | 本人独立练习项目；没有工作区工具时只做能验证的部分。 |
| [036～040 排期](../../labs/036-board.md) | 纸笔即可 | 可选网页实践使用另一份全新空白私有练习库。 |
| [041～045 质量检查](../../labs/041-local-checks.md) | 教材根 | 041 创建的临时 `course/`；044 导出的 `site/` 供 045 回退。 |
| [046～050 结业](../../labs/046-contracts.md) | 教材根查旧标签、读新版工具 | 新建 `practice/` 和平级任务树 `a/`、`b/`；不在教材库开发。 |

实验遇到异常先保留输出和目录。临时目录可能被系统清除，学习记录和重要成果请另存到自己的持久存储中。
