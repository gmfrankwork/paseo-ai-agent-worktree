# Paseo｜连接这台 Mac，找对已有工作树

完成 [LAB-006](../../labs/006-isolation.md) 后，先让 Paseo 找到已有的 `main/` 和 `develop/`。本页只用本机桌面版，不搭服务器、不做远程配对、不新建 Git 工作树。还没准备 AI 账号也能先核对路径。

## 1. 安装并确认主机

主机（Host）是实际存放文件和运行命令的电脑。桌面版自带后台服务（Daemon），负责在这台电脑上打开目录和启动工具。**这条路线中，桌面客户端、后台服务和仓库都在同一台 Mac 上。**

1. 苹果菜单 →“关于本机”，核对 macOS 版本和芯片。打开 [Paseo 官方下载页](https://paseo.sh/download)，选 `Desktop` → `macOS` 的稳定版。核对时要求 macOS 13 或更新；不要选 `Native Desktop (Experimental)`、`Nightly` 或 `Server`。
2. 有安装权限才继续。若下载的是 `.dmg`，双击打开，把 Paseo 拖到“应用程序”（`Applications`），从那里启动。若系统拦截、要求覆盖已有安装或来源不明，取消并核对，不关闭安全保护。
3. 等首次启动完成，桌面版自动启动并连接本机服务，不需要另装命令行服务或扫描二维码。进入 `Settings` → 这台 Mac 对应的主机 → `Overview`，如有 `Full status` 可展开；再到 `Settings` → `About` 记录应用和主机版本。能打开该主机的 `Providers` 并浏览本机项目目录，才继续。

主机为空、一直离线或只见远程主机？先确认打开的是常规桌面版，记录版本和脱敏错误，查看[官方排障](https://paseo.sh/docs/troubleshooting.md)。不要再开一个服务、开放端口或分享配对码。无安装权限时直接用第 3 节的手工路线。

## 2. 新建的是工作区，不是工作树

项目（Project）把相关任务归组；工作区（Workspace）指向一个真实目录，容纳终端和会话；工作树（Worktree）是 Git 实际检出文件的目录。两个会话指向同一个目录，就会看到同一份文件。

先在 Mac 终端 `~/project/book-flow-lab/` 运行 `git -C main worktree list`。`-C main` 指定从主工作树查询，找出路径末尾为 `/main` 和 `/develop` 的两行，分支应分别是 `[main]` 和 `[develop]`，中间是提交标识。少一对就先回 [LAB-005](../../labs/005-add-worktree.md) 排查。

1. 在 Paseo 打开 `＋` → `New workspace`（新建工作区），确认选中本机。选已有项目；第一次添加本地仓库时选 `~/project/book-flow-lab/main/`，不是外层 `book-flow-lab/` 或隐藏的 `.git/`。若出现 macOS 文件选择框，可按 `Command + Shift + G` 输入 `~/project/book-flow-lab/main/` 再回车。
2. 找到 `Isolation`（目录选择）。[LAB-007 的中文界面记录](../../labs/007-paseo.md)中，入口可能显示为主机名旁的「新建 worktree」。**先改选再确认**：

| 准备打开 | 应选 | 新终端应在 |
|---|---|---|
| 主工作树 | `Project directory`（项目目录） | `~/project/book-flow-lab/main/` |
| 第二个工作区，仍选同一项目 | `Existing worktree`（已有 worktree）→ `develop` | `~/project/book-flow-lab/develop/` |

**先做第一行。** 保留「无配置」，跳过初始化脚本。若界面支持不启动智能体就创建工作区，确认路径后使用该方式；若需要先发消息，停在发送前，按 [AI 提供方指南](AI-Provider.md) 准备第一条只读消息。已有工作区直接打开，不重复创建。第二行留到 LAB-007 对照操作。

不要选 `New worktree`，它会另建目录和分支。若只有分支名，看第 2 节开始时的 Git 列表来配对。找不到目标或必须执行未知脚本时取消，不切分支、不删除项目。

## 3. 用终端验收，别看显示名称

在每个已打开的 Paseo 工作区选 `New terminal`，就在启动目录执行，**不要先 `cd`**：

```bash
pwd
git branch --show-current
git rev-parse --path-format=absolute --git-common-dir
```

依次看实际路径、当前分支和 Git 公共目录的绝对路径。第一个工作区应是 `main/`、`main`，第二个是 `develop/`、`develop`，公共目录都指向同一个 `main/.git`。路径不对或分支为空就停，回查主机、项目和目录选择。

**无 Paseo 或无提供方**：开两个 Mac 终端，分别用 `cd ~/project/book-flow-lab/main` 和 `cd ~/project/book-flow-lab/develop` 进入已有目录，再各做上面的三项查询。只记录“Git 目录核对通过”，不能据此认定 Paseo 或智能体通过。

依据 [Paseo 安装](https://paseo.sh/docs/installation.md)、[工作区](https://paseo.sh/docs/workspaces.md)及[版本记录](https://paseo.sh/changelog)（2026-12-31 核对，桌面稳定版 0.23 系列文档背景）。中文入口来自课程记录，不是本次逐屏实测；名称不同以本机版本和实际路径为准。

[返回 LAB-007 · 接入已有工作树](../../labs/007-paseo.md) · [返回课程目录](../../labs/README.md)
