# AI 提供方｜在 Paseo 发出第一条只读任务

提供方（Provider）负责把 Paseo 接到实际执行任务的工具。这里选一条路线：**本机 Paseo → Codex 命令行工具 → ChatGPT 登录**。目标是让一个 AI 智能体（Agent，按授权执行任务的助手）只查三项 Git 信息，再由人独立验证。无需自定义角色、插件或 API 密钥。

## 1. 先决定要不要接入

- 已完成 [LAB-006](../../labs/006-isolation.md)，[Paseo](Paseo.md) 已连接存放练习库的 Mac。下面使用该机同一用户、默认 zsh 终端，只操作自己的无敏感数据练习库。
- 到 [ChatGPT](https://chatgpt.com/) 登录或按页面注册、验证本人账号，确认允许使用 Codex、有可用额度，且允许把任务、项目上下文和工具输出（包括本机完整路径）发给服务商。GitHub 登录不提供模型权限；本机运行工具也不代表模型离线。套餐和限额以账号页面为准，API 另行计费。
- **没有可用额度、不想付费、不能安装或不允许外发？** 不必购买或借用密钥。直接做 [Paseo 指南第 3 节](Paseo.md) 的双终端检查，手工填“目录、分支、公共目录”，将智能体一项标为未验证。

## 2. 在主机安装并登录 Codex

在 Mac 终端主目录 `~`，先检查安装条件和是否已有 Codex：

```bash
node --version
npm --version
command -v codex
```

前两行应显示版本，缺少时按[环境指南](README.md)安装 Node.js 长期支持版及 npm。最后一行查找可执行程序；已有可信路径就跳过安装，直接验证版本。只装 ChatGPT 桌面应用不等于装了 Codex 命令。

仅首次安装：在同一 Mac 终端 `~`，核对包名后联网安装到自己的用户目录：

```bash
npm install -g --prefix "$HOME/.local" @openai/codex
```

`-g` 安装可供多个目录使用的命令，`--prefix` 把这次安装限制到指定前缀，不在练习库内添加依赖。失败就停，不用 `sudo` 提权。

另开 Mac 终端，在 `~` 执行 `codex --version`。若显示版本号，跳过下面的路径设置。若报 `command not found`（找不到命令）：

1. 在该终端 `~` 执行 `"$HOME/.local/bin/codex" --version`。有版本号才继续，说明程序已安装，但搜索路径 `PATH` 可能缺少这个目录。
2. 只对本人的默认 zsh 环境：若已有 `~/.zprofile`，先在访达的个人主目录按 `Command + Shift + .` 显示隐藏文件，选中 `.zprofile`，按 `Command + D` 复制并确认副本可读。由组织管理或不确定时请管理员协助。在终端 `~` 输入 `nano ~/.zprofile` 打开登录配置，在末尾单独增加一行 `export PATH="$HOME/.local/bin:$PATH"`，不要替换原文。按 `Control + O`、回车保存，`Control + X` 退出。撤销时只移除自己新增的这一行。
3. 新开终端，在 `~` 重查 `command -v codex` 和 `codex --version`，应找到刚装的命令并显示版本。否则先停。

在上述 Mac 终端 `~` 执行 `codex login status` 查询登录状态。已有本人 ChatGPT 登录就跳过下一步。若提示未登录，在同一位置启动浏览器授权：

```bash
codex login
```

核对官方登录页、本人账号和授权对象，选择用 ChatGPT 登录并按提示确认；账号不对就取消。回到终端 `~` 重查 `codex login status`，应显示通过 ChatGPT 登录。不要分享回调地址或凭据文件。需要退出时，在同一位置用 `codex logout`，再查状态；这可能同时影响共用登录的编辑器扩展。

## 3. 确认 Paseo 能调用它

1. 若安装前已打开 Paseo，确认没有运行中的任务、保存工作后，退出并重开桌面版，让本机服务重新读取搜索路径。
2. `Settings` → 本机主机 → `Providers` → `Codex` → `Refresh`。`Ready` 表示能找到工具，**不证明有额度、已登录或请求成功**。
3. 若为 `Not installed`（未找到），从该提供方的 `⋮` → `Diagnostic report` 比较 `Resolved path`、`Version` 与上节新终端的结果。不同就先查主机、系统用户和 `PATH`。不要把含私人路径或凭据的整份报告贴到聊天里。

## 4. 给第一个智能体划定边界

先由人在 Mac 终端 `~/project/book-flow-lab/main/` 查询，作为对照：

```bash
pwd
git branch --show-current
git rev-parse --path-format=absolute --git-common-dir
git status --short --branch -uall
```

前三行应依次对应 `main/`、分支 `main` 和公共目录 `main/.git`。最后一行以短格式显示分支、文件变化和所有未跟踪文件。只应有分支信息；有其他变化就停，保留现场。

在 Paseo 打开已有主工作区的新会话，或按 [Paseo 指南](Paseo.md) 在 `New workspace` 选择本机项目 `main/` → `Project directory`。在新会话的提供方选择 `Codex`，保留账号可用的默认模型，权限选 `Read-only`（只读），不用自定义配置。若无法确认只读权限，改做手工路线，不开完全访问。确认后在消息框发送一次：

```text
你是 LAB-007 只读检查员。只在启动目录查询，预期为 ~/project/book-flow-lab/main/，分支 main。
仅依次运行 pwd、git branch --show-current、git rev-parse --path-format=absolute --git-common-dir。
任一步报错、路径或分支不符、要求扩大权限，立即停止并报告。不得读取文件内容、切目录或分支、写入、联网调用其他工具或派生智能体。
按“实际路径末尾、分支、公共目录末尾、结论”回答，用 ~ 隐去个人主目录。完成后停止。
```

提示词不能替代权限隔离。检查会话中的工具记录，拒绝额外操作。再由人在该工作区 `New terminal` **不先切目录**，直接重做上面四行。路径、分支和公共目录与人查结果相符，Git 状态前后一致，才算首轮通过。登录失败回第 2 节；额度不足就停，不反复发送。继续 LAB-007 时再对照 `develop/`，不要照搬这里的 `main` 预期。

官方依据（2026-12-31 核对，Paseo 桌面 0.23 系列文档背景，未实装或调用模型）：[Paseo 接入 Codex](https://paseo.sh/docs/providers/codex.md)、[排障](https://paseo.sh/docs/troubleshooting.md)、[Codex 登录](https://developers.openai.com/codex/auth/)、[npm 安装位置](https://docs.npmjs.com/cli/v11/configuring-npm/folders)。控件名称、可用模型和权限随版本及账号变化。

[返回 LAB-007 · 验证两个工作区](../../labs/007-paseo.md) · [返回课程目录](../../labs/README.md)
