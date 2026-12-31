# Git｜把自己的私有练习库下载到 Mac

Git 在电脑上管理版本，GitHub 托管网上的仓库。先完成 [LAB-003](../../labs/003-first-pr.md)，确认浏览器里自己的 `book-flow-lab` 已有 `main`、`develop` 两个分支（Branch，指向一条开发线当前版本的名字）。本页只克隆一次并核对署名，不提交、不推送。

## 1. 检查或安装 Git

在 [Mac 终端](Terminal.md)的任意目录运行 `git --version`。看到 `git version 2.31.0` 或更高版本就跳到下一节。若系统已经提示安装命令行工具，不要重复发起。

仅当缺少工具、允许联网安装时，在 Mac 终端任意目录请求 Apple 命令行工具：

```bash
xcode-select --install
```

`--install` 打开安装请求。确认是系统提示，选“安装”并按提示完成；无安装权限选“取消”。另开终端重查版本。若已装但版本过低，先检查系统的软件更新或请管理员升级，别删除原工具。

## 2. 给这一次下载准备凭据

**网页登录、终端访问、提交署名是三件事。** 已有可用的 HTTPS 凭据助手（替 Git 取用登录凭据的工具），按 [LAB-004](../../labs/004-clone.md) 完成克隆后直接看第 4 节。首次访问自己的私有仓库、还没有凭据时，按下面的方法操作。

> [!WARNING]
> 个人访问令牌（Personal Access Token）相当于有范围和期限的密码。只在可信设备上使用，不放进命令、网址、文件、聊天或截图。GitHub 的 HTTPS 密码提示不接受网页登录密码。

1. 在 GitHub 打开自己的 `book-flow-lab` → `Code` → `HTTPS`，核对所有者和仓库名。保留该页，在新标签页做下一步。
2. 头像 → `Settings` → `Developer settings` → `Personal access tokens` → [Fine-grained tokens](https://github.com/settings/personal-access-tokens) → `Generate new token`。名称填 `book-flow-read`，`Expiration` 选够本次练习的短期限，`Resource owner` 选本人。
3. `Repository access` → `Only select repositories` → 只选 `book-flow-lab`。在 `Permissions` 添加 `Contents`（仓库内容），选 `Read-only`，保留必需的只读 `Metadata`。选不到仓库或要求额外权限就取消，先查账号和归属。
4. 核对范围再点 `Generate token`。生成后立即存入自己的密码管理器。每次 Git 询问 `Username` 时输入 GitHub 用户名，**只有在 `github.com` 的 `Password` 提示下**才粘贴令牌，输入不显示是正常的。若已回到 `%` 或 `$` 提示符，切勿粘贴。

## 3. 先试读，再克隆到 `main/`

回到仓库页，从 `Code` → `HTTPS` 复制**完整仓库地址**，替换下面两处示例地址。每次都从仓库页复制，避免误粘贴令牌。`-c credential.helper=` 只为本次命令清空凭据助手列表，不改长期配置，所以联网时可能每次都要输入凭据。

在 Mac 终端任意目录，联网只查服务器分支：

```bash
git -c credential.helper= ls-remote --heads https://github.com/你的用户名/book-flow-lab.git
```

`ls-remote --heads` 列出分支及版本标识。应同时看到 `refs/heads/main` 与 `refs/heads/develop`。出现 `Repository not found`（找不到仓库或无权访问）或 `Authentication failed`（认证失败），先在网页核对账号、地址、令牌范围和有效期，修正后只重试查询。

按 [LAB-004 第 6 节](../../labs/004-clone.md) 建立外层容器，**停在克隆之前**。已经建好就不要重建。在 Mac 终端 `~/project/book-flow-lab/` 用 `pwd` 核对路径、`ls -A` 确认空目录。已有 `main/` 或其他内容就停，不覆盖、不重试。仍在空容器执行 `git rev-parse --show-toplevel`，必须明确报 `not a git repository`，不能打印上级项目路径。否则停下，按 004 第 6 节重新选址。

在 Mac 终端的上述空容器中，用下面这行**代替**该课的 `git clone`，两处只做一次：

```bash
git -c credential.helper= clone -b main https://github.com/你的用户名/book-flow-lab.git main
```

`clone` 下载仓库，`-b main` 选择分支，末尾 `main` 指新建的本地目录。失败时保留现场，先检查有没有残留目录，不删除重来。

仍在 Mac 终端 `~/project/book-flow-lab/`，只读检查下载结果：

```bash
git -C main remote -v
git -C main branch -avv
```

`-C main` 让 Git 到 `main/` 中查询，不移动终端。`remote -v` 显示远端地址，`origin` 应指向自己的仓库；`branch -avv` 列出分支和跟踪详情，应有 `* main` 和 `remotes/origin/develop`。从 LAB-004 的克隆后检查继续。后续联网查询若仍使用临时令牌，同样在 `git` 后加 `-c credential.helper=`。

用完或疑似泄露，立即在 `Fine-grained tokens` 核对名称并 `Delete` 撤销。此令牌**不能推送**。到 [LAB-010](../../labs/010-publish.md) 确有写授权时才另配本人练习库的写凭据（普通文件推送需 `Contents: Read and write`），不要给其他仓库授权。

## 4. 只设置这一个仓库的提交署名

提交（Commit）记录一个版本和人的署名。以下都在 Mac 终端 `~/project/book-flow-lab/`，先读现有配置，输出只在本机看：

```bash
git -C main config --show-origin --get user.name
git -C main config --show-origin --get user.email
```

`--get` 读取指定项，`--show-origin` 显示来源。未设置时可能无输出；报错先停。有值则私下记好原值与来源，若已正确可跳过写入。已有他人管理的配置先询问。

仅在自己的练习库，仍在上述容器，把引号内两项换成公开署名和 [GitHub 的 Emails 设置页](https://github.com/settings/emails)显示的完整 `noreply` 地址，再写入：

```bash
git -C main config --local user.name '你的公开署名'
git -C main config --local user.email '你的完整隐私地址'
```

`--local` 对这个仓库及普通关联工作树生效，不改全局设置或既有提交。要撤销，在原位置用同样命令恢复原仓库值；原来没有仓库级设置的项，确认只由自己新增后，可用 `git -C main config --local --unset user.email` 移除该项，署名项则换成 `user.name`。重查来源，防止又露出私人地址。

在 Mac 终端 `~/project/book-flow-lab/` 只读复核实际身份：

```bash
git -C main var GIT_AUTHOR_IDENT
git -C main var GIT_COMMITTER_IDENT
```

`var` 分别显示实际作者和提交者。两者均为预期署名及隐私地址才通过；不符时停止提交，检查配置来源及环境变量。不要公开这两行输出。

官方依据（2026-12-31 核对，Git 2.31+、GitHub.com 个人仓库，未实办令牌或联网克隆）：[Mac 安装](https://git-scm.com/install/mac)、[凭据助手](https://git-scm.com/docs/gitcredentials)、[令牌管理](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)、[克隆](https://git-scm.com/docs/git-clone)、[仓库配置](https://git-scm.com/docs/git-config)。

[返回 LAB-004 · 检查克隆结果](../../labs/004-clone.md) · [返回课程目录](../../labs/README.md)
