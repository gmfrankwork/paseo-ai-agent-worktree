# LAB-004｜只克隆一次，读懂 origin

[学习路线](../docs/field-guide/README.md) · 上一步：[LAB-003 · 让 develop 收到 README](003-first-pr.md)

## 1. 实验基本信息

位置：Mac 终端 → ~/project/book-flow-lab/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

只克隆一次，读懂 origin。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

已完成 LAB-003；Git 2.31+，私有库须已配置有权访问的 Git 凭据。

## 4. 实验开始前的状态

本地还没有这个练习库的副本。

## 5. 相关概念与工作原理

绝对路径以 / 开头，~ 由终端展开为主目录，点号表示当前目录，双点表示上一级。origin 是克隆时给源地址取的本地别名。

## 6. 实验操作步骤

**位置：Mac 终端，任意目录。** 先检查 Git，再建立容器。若 Git 不可用先安装 Git；若第二个 mkdir 提示目录已存在，先检查内容，不要覆盖或删除已有项目。

```bash
git --version
mkdir -p ~/project
mkdir ~/project/book-flow-lab
cd ~/project/book-flow-lab
pwd
ls -A
```

**位置：`~/project/book-flow-lab/`，确认是空目录。** 不要在这里执行 `git init`。在自己仓库 Code → HTTPS 复制地址，用它替换下面的完整示例 URL。

```bash
git clone -b main https://github.com/你的用户名/book-flow-lab.git main
```

第一个 `main` 是检出的分支，末尾 `main` 是目录名。省略末尾参数会再嵌套一层同名仓库目录。这里没有加 `--single-branch`，所以 Git 也会获取其他远程分支的状态。

**位置：仍在容器目录。** `-C main` 表示让 Git 到 `main/` 操作，不改变终端位置。

```bash
git -C main remote -v
git -C main branch -avv
```

确认 `origin` 指向自己的仓库。GitHub 的 `develop` 是远程分支；`origin/develop` 是本地上次获取的远程状态；本地可提交的 `develop` 还没创建。`origin/HEAD` 表示本地记录的远程默认分支指向。若缺少 `origin/develop`，先确认远程已建分支，再从容器目录执行 `git -C main fetch origin` 并复查。

执行目录：`~/project/book-flow-lab/`。以下只查询，不更新本地引用。不要公开带凭据的远端地址。

```bash
git -C main branch --show-current
git -C main ls-remote --heads origin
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

- [ ] main 是当前分支；远端和本地跟踪列表均出现 develop。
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

[LAB-005 · 从 main 建立平级 develop](005-add-worktree.md)
