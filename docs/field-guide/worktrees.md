# 为什么 main 用 git clone，而 develop 用 git worktree add？

GitHub 上的 `main` 和 `develop` 都是分支。既然它们地位相同，为什么在本地要用两条不同的命令？

**区别在于操作前本地有没有仓库，而不在于分支叫什么。** 第一次要从 GitHub 把仓库克隆到电脑上；第二次仓库已经有了，我们只是想让两个分支的文件同时摆在面前。如果先克隆 `develop`，也可以反过来为 `main` 添加工作树。

> [!NOTE]
> 以下以 `~/project/book-flow-lab` 为项目容器目录。已经创建好两个工作树的读者，请直接跳到最后的只读验证，不要重复执行创建命令。

## 第一步：本地还没有仓库

**执行目录：`~/project/book-flow-lab/`**（已创建的空目录）。

```bash
git clone -b main https://github.com/你的用户名/book-flow-lab.git main
```

`-b main` 选择最先检出的分支，末尾的 `main` 指定目录名。省略末尾的目录名，Git 默认会在当前目录下再建一个 `book-flow-lab/`，而不是 `main/`。

这里没有使用 `--single-branch`。在本例中，Git 也获取了 `origin/develop`，即本地记录的 GitHub `develop` 分支位置。此时还没有本地 `develop` 分支，也没有 `develop/` 目录。

## 第二步：能不能照着 main 再克隆一次？

**可以，但结果不同。** 下面两种方案二选一。本教程使用方案 B。

### 方案 A：再次克隆（仅供比较，不要执行）

假设仍在**容器目录 `~/project/book-flow-lab/`** 中执行：

```bash
git clone -b develop https://github.com/你的用户名/book-flow-lab.git develop
```

### 方案 B：复用仓库，添加工作树（本教程采用）

**从容器目录进入 `main/`**，确认 `pwd` 输出以 `/book-flow-lab/main` 结尾：

```bash
cd ~/project/book-flow-lab/main
pwd
```

**执行目录：`~/project/book-flow-lab/main/`**。本例假设本地还没有 `develop` 分支，且 `origin/develop` 已存在。

```bash
git worktree add -b develop ../develop origin/develop
```

两个方案在 Finder 里看起来几乎一样，区别藏在 `.git` 里：

```text
方案 A：两个本地仓库            方案 B：一个本地仓库，两个工作树
├── main/                       ├── main/
│   └── .git/  仓库 1           │   └── .git/  共享仓库数据
└── develop/                    └── develop/
    └── .git/  仓库 2               └── .git   指向工作树元数据的文件
```

例如，在 `develop/` 里新建一个本地分支但还没推送。方案 A 中，`main/` 所属的仓库不知道这个分支；方案 B 中，两个工作树都能列出它。但你在 `develop/` 中编辑文件或暂存修改，不会改动 `main/` 的工作文件或暂存区。这正是多个 Agent 并行开发所需要的。

### 读懂三个 develop

| 参数 | 回答的问题 | 本例含义 |
|---|---|---|
| `-b develop` | 新建哪个本地分支？ | 创建本地 `develop`，不是在 GitHub 上再建一次 |
| `../develop` | 文件放在哪里？ | 从当前 `main/` 回到上一级，再创建平级的 `develop/` |
| `origin/develop` | 从哪个版本开始？ | 使用本地上次获取的远程 `develop` 分支位置，而不是当前 `main` 的提交 |

两条命令都有 `-b`，但 `clone -b` 是选择克隆后检出的分支，`worktree add -b` 是新建本地分支。若本地 `develop` 已存在，不要重复新建，先检查它是否已被其他工作树使用。

## 只读验证：如何证明共享的是同一个仓库？

**从任意目录进入容器目录**，再执行下面的查询。`git -C main` 表示让 Git 在 `main/` 中执行命令，不会改变终端当前位置。

```bash
cd ~/project/book-flow-lab
git -C main worktree list
git -C main rev-parse --path-format=absolute --git-common-dir
git -C develop rev-parse --path-format=absolute --git-common-dir
```

第一条查询应列出 `main/` 和 `develop/`（后续可能还有其他工作树）。后两条查询应输出同一个以 `/book-flow-lab/main/.git` 结尾的绝对路径。判断是否共享仓库，看的是公共 Git 目录，而不是两个文件夹是否相邻或同名。


## 嵌套目录也能用吗？

| 布局 | 代价 | 适用场景 |
|---|---|---|
| `main/` 与 `develop/` 平级 | 外层不能直接运行仓库命令 | 本教程，终端路径清楚 |
| `main/.worktrees/任务/` | 主树可能看见嵌套目录，需处理忽略、搜索、备份边界 | 已约定工具布局的团队 |
| 集中放在其他路径 | 相对路径示例要改，容易选错主机 | 工具自动管理目录 |

**目录不是权限边界。** 两个 Agent 仍能写到相邻目录；启动两个图书服务还会争用同一个端口、同一数据库。每个任务另定端口、测试库与允许写入的路径。不要把两份工作树当备份：若公共对象库损坏，两边都可能无法使用。

[验证共享关系](../../labs/006-isolation.md) · [返回学习路线](README.md)
