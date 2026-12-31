# 新手环境准备｜这节课要装什么？

第一次学，从 [GitHub 注册与登录](GitHub.md) 开始。**前三课只用浏览器**，能登录、验证邮箱并创建自己的练习仓库，就可以回到 [LAB-001](../../labs/001-repository.md)。不用先买 AI 套餐或安装整套开发工具。

## 1. 按课程选入口

下表按 macOS 编写。已有工具先查版本，只补当前课缺的部分。终端（Terminal）是输入文字命令、查看结果的窗口。

| 到了哪一步 | 需要什么 | 操作后检查什么 |
|---|---|---|
| [001～003](../../labs/001-repository.md) 网页协作 | 浏览器、[GitHub](GitHub.md) 个人账号 | 能打开自己的 `book-flow-lab`，不是别人的示范仓库 |
| [004～006](../../labs/004-clone.md) 下载练习库、并排打开分支 | [终端](Terminal.md)、[Git 2.31+ 与私库认证](Git.md) | `main/` 与 `develop/` 平级，分支各自对应 |
| [007](../../labs/007-paseo.md) 以及后续智能体练习 | [Paseo 桌面版](Paseo.md)；要发消息再配 [AI 提供方](AI-Provider.md) | 本机路径正确，首个只读回复能由人复核；无权限可手查 |
| [008～023](../../labs/008-issue.md) 开发与审核 | 前面的工具、纯文本编辑器；[010](../../labs/010-publish.md) 前复核提交署名及写权限 | 署名不含私人邮箱；只读凭据不能推送 |
| [024～025](../../labs/024-integration.md) 联调与复盘 | Python、浏览器 | 可从本机打开联调页面 |
| [026～035](../../labs/026-solo.md) 对照与集成 | 脚本用 Bash；[030～033](../../labs/030-same-line.md) 加 Node.js | 版本符合下节要求；[029](../../labs/029-native-worktree.md) 另需能调用工作区工具的 Paseo 会话或 MCP 客户端，没有就读案例 |
| [036～040](../../labs/036-board.md) 项目管理 | 纸笔即可；网页实操另用全新私有练习库 | 能区分纸面记录和 GitHub 上的实际状态 |
| [041～045](../../labs/041-local-checks.md) 检查、预览与[046～050](../../labs/046-contracts.md) 综合练习 | Git、Bash；041 的检查用 Python 和 Node.js；调度及预览按课加 Python、浏览器 | 工具达标，能分清教材目录、个人练习库和临时目录 |

`~/project/book-flow-lab/` 是个人练习的外层文件夹，不是教材目录。看到“教程库根目录”时，不要在练习库里找 `labs/` 或 `scripts/`。没有对应目录先停，不要自己创建同名空文件夹来代替。

## 2. 按需补齐三个工具

在 [macOS 终端](Terminal.md) 任意目录，只运行本课需要的行。`--version` 只问版本；如果系统弹出安装请求，先看下面的用途再决定。

```bash
bash --version
python3 --version
node --version
npm --version
```

1. **Bash** 是运行命令和脚本的解释器。出现 `GNU bash` 和版本号即可先用系统版。课程要求“在 Bash 中”时，按[终端指南](Terminal.md)进入，不要直接把整段脚本贴到默认的 zsh 中。
2. **Python 3.9+** 用来执行检查、启动本机预览。若缺少，打开 [Python 的 Mac 下载页](https://www.python.org/downloads/macos/)，选兼容本机的稳定 Python 3 → `macOS installer`，打开 `.pkg` 按提示安装。按[官方安装说明](https://docs.python.org/3/using/mac.html)，在“应用程序”中新装的 Python 版本目录双击 `Install Certificates.command` 完成证书安装。不移除系统 Python。
3. **Node.js 18+** 在浏览器外运行 JavaScript。新装选[官网下载页](https://nodejs.org/en/download)的长期支持版（LTS）→ `macOS` → 安装包 `.pkg`，按向导安装。`node` 应显示 `v` 开头的版本；包管理器 `npm` 用于安装 Codex，走这条路线时也要有版本号。看网页本身不需要装 Node.js。

安装需联网和本机授权。核对来源、系统要求和安装目标后再确认；无权限就取消，请管理员协助。安装后**另开终端**重查同一行。仍报 `command not found`（找不到命令）或版本过低，就先停在这里，不重复安装或改系统文件。

版本下限取自各课前置条件，不是新装建议。官方页面核对于 2026-12-31；安装选项会随系统和发行版变化，未在新机逐屏复测。

[返回课程目录](../../labs/README.md)
