# LAB-004｜只克隆一次，读懂 origin

[全部 50 课](README.md) · 上一步：[LAB-003 · 让 develop 收到 README](003-first-pr.md)

## 1. 实验基本信息

位置：Mac 终端 → ~/project/book-flow-lab/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

只克隆一次，读懂 origin。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已完成 LAB-003。先按[终端入门](../docs/getting-started/Terminal.md)打开 macOS 终端（输入命令、查看输出的窗口），按 [Git 安装与私库认证](../docs/getting-started/Git.md)第 1～3 节确认 Git 2.31+ 和终端访问权限。网页已登录不等于终端已认证。用临时令牌时，先按本课第 6 节建容器，再按指南克隆一次，直接回到本课的克隆后检查。

## 4. 实验开始前的状态

首次克隆前本地还没有这个练习库的副本。已完成克隆就跳过创建目录和克隆步骤，不要在原位置重复操作。若已按[教材获取说明](../docs/field-guide/materials.md)下载教材，保留在另一处。下面的 `main/` 是**个人练习库**的主工作树，不是教材目录，也不要建在教材目录里面。

## 5. 相关概念与工作原理

绝对路径以 / 开头，~ 由终端展开为主目录，点号表示当前目录，双点表示上一级。origin 是克隆时给源地址取的本地别名。

## 6. 实验操作步骤

**位置：Mac 终端，任意目录。** 逐行输入，按回车执行。看到错误就停，不要一次粘贴整页。先查版本：

```bash
git --version
```

应显示 `git version` 和不低于 2.31 的版本号。若提示安装工具或找不到命令，返回 [Git 准备](../docs/getting-started/Git.md)。达标后，在同一 Mac 终端、任意目录检查上级路径：

```bash
ls -ld "$HOME/project"
```

已有普通目录就直接检查它；若明确报不存在，先用 `git -C "$HOME" rev-parse --show-toplevel` 检查主目录。**这里预期 Git 报 `not a git repository`（不是 Git 仓库）**。输出仓库路径、遇到权限错误、符号链接或不确定的结果就停，改选独立的普通目录并在后文统一替换。只有确认主目录不是仓库且 `project/` 不存在，才在原窗口执行 `mkdir "$HOME/project"` 创建它。

在 Mac 终端、任意目录，检查已经存在的上层目录是否属于某个 Git 工作树：

```bash
git -C "$HOME/project" rev-parse --show-toplevel
```

`-C` 指定检查位置，不改变终端目录；`--show-toplevel` 查该位置所属的工作树根路径。仍然**只接受 `not a git repository`**。如果输出路径，继续建树会让其他仓库看到你的练习文件，不能靠子目录为空来判断安全。

确认安全后，在同一窗口执行 `mkdir ~/project/book-flow-lab` 建容器。若提示已存在，先查是不是上次的容器；有内容则不要覆盖、删除或重复克隆。只有成功才在原窗口进入新目录：

```bash
cd ~/project/book-flow-lab
```

`cd` 只改变当前窗口的位置。成功通常没有输出。现在应在 `~/project/book-flow-lab/`，检查位置和隐藏项：

```bash
pwd -P
ls -A
git rev-parse --show-toplevel
```

`pwd -P` 打印物理路径，末尾必须是 `/project/book-flow-lab`；`ls -A` 应成功且没有条目。最后一项仍应明确报 `not a git repository`。三项任一不符就停，别把其他错误也当作通过。

**位置：`~/project/book-flow-lab/`，确认是空目录。** 不要在这里执行 `git init`。打开 003 那个个人练习库网页 → `Code` 文件列表 → `Code → Local → HTTPS` 复制克隆地址，用它替换下面的完整示例 URL。核对域名、所有者和库名后再执行，不输入网页密码，不在地址里嵌入令牌。

```bash
git clone -b main https://github.com/你的用户名/book-flow-lab.git main
```

第一个 `main` 是检出的分支，末尾 `main` 是目录名。省略末尾参数会再嵌套一层同名仓库目录。这里没有加 `--single-branch`，所以 Git 也会获取其他远程分支的状态。

**位置：仍在容器目录。** `-C main` 表示让 Git 到 `main/` 操作，不改变终端位置。

```bash
git -C main remote -v
git -C main remote get-url --push --all origin
git -C main branch -avv
```

`remote -v` 显示获取、推送地址；`--push --all` 列出所有推送目标。两种用途都只能指向同一个自己的练习库，否则停止，不改配置。GitHub 的 `develop` 是远程分支；`origin/develop` 是本地上次获取的远程状态；本地可提交的 `develop` 还没创建。`origin/HEAD` 表示本地记录的远程默认分支指向。若缺少 `origin/develop`，先确认远程已建分支，再从容器目录执行 `git -C main fetch origin` 并复查。

执行目录：`~/project/book-flow-lab/`。以下只查询，不更新本地引用。不要公开带凭据的远端地址。

```bash
git -C main branch --show-current
git -C main ls-remote --heads origin refs/heads/main refs/heads/develop
```

`branch -avv` 的 `-a` 包含远程跟踪引用，`-vv` 补充上游和工作树信息。`ls-remote --heads` 联网查询服务器分支，不下载文件。

## 7. 真实项目案例

正式项目只有 main 由 clone 得到；外层容器不是第二个仓库。

## 8. 不同方案对比

HTTPS 使用凭据助手；已有 SSH 配置者也可以复制自己的 SSH 地址，无需同时配置两种。

## 9. 常见问题与解决方法

Repository not found 也可能是私有库无权限。

## 10. 异常恢复方法

先在浏览器核对登录账号与地址；不要把 Token 填进 URL，也不要在部分克隆的目录里反复尝试。

## 11. 实验验收清单

- [ ] `main` 是当前分支；远端和本地跟踪列表均出现 `develop`。逐行对照 003，`refs/heads/main` 与 `refs/heads/develop` 两行 ID 分别与两次记录吻合。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：Mac 终端 → ~/project/book-flow-lab/。目标：main 是当前分支；远端和本地跟踪列表均出现 develop。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

origin/HEAD 是另一个业务分支吗？

## 14. 参考答案

不是，它通常是指向远程默认分支跟踪引用的符号引用。

## 15. 实验总结

克隆建立本地副本，远端与跟踪引用不能混用。

## 16. 下一节学习内容

保留容器和其中唯一的 `main/`，不要再克隆 `develop`。继续 [LAB-005 · 从 main 建立平级 develop](005-add-worktree.md)
