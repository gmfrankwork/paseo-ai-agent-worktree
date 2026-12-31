# GitHub｜用自己的账号进入第一课

GitHub 是在线保存和协作管理仓库（Repository，保存项目版本历史的地方）的网站。准备一台可信设备、浏览器和能收信的个人邮箱。目标是用自己的已验证账号登录；建仓库留给 [LAB-001](../../labs/001-repository.md)。

## 1. 注册、验证、登录

1. **已有账号直接登录，不要重复注册。** 新用户打开 [GitHub 注册页](https://github.com/signup)，按提示填写邮箱、独立强密码和可公开的用户名，完成人机验证。个人免费账号即可。确认前检查网址是 `github.com`；不想创建就关闭页面。
2. 打开 GitHub 发来的验证邮件，按本次页面提示输入验证码或打开验证链接。若需登录，到 [Sign in](https://github.com/login) 输入用户名或邮箱和密码，完成设备验证；用 Google 或 Apple 注册的账号沿用原登录方式。
3. 点头像 → `Your profile`，核对用户名。再到头像 → `Settings` → [Emails](https://github.com/settings/emails)，确认主邮箱已验证。没收到信？先核对拼写、垃圾邮件和当前账号，再用 `Resend verification email` 重发。仍显示未验证就先停，不要再注册一个账号。

## 2. 保护账号和署名

1. 在 `Settings` → `Emails` 勾选 `Keep my email addresses private`，建议同时开启阻止暴露私人邮箱的命令行推送选项。复制页面给出的完整 `noreply` 隐私地址备用，不自行拼写。网页隐私选项不会修改电脑上的 Git 署名，也不能抹掉旧版本中的邮箱。
2. 开启双重验证（2FA，登录时再用第二种方式证明身份）。用可信的验证器应用，在 GitHub 头像 → `Settings` → `Password and authentication` → `Enable two-factor authentication`，扫描网页二维码，输入应用生成的六位动态码。已启用就核对可用方式，不重新绑定。
3. 在 `Save your recovery codes` 选择 `Download`，把恢复码放到即使手机丢失也能访问的安全位置。确认能取回后才点 `I have saved my recovery codes`。回到同一安全页确认已启用。验证失败时保留现有登录会话，核对设备时间和账号，不关闭安全保护来绕过验证。

> [!WARNING]
> 密码、验证码、绑定二维码、恢复码和访问令牌都不能发给助教或智能体，也不要存进仓库。若误发，立即停止分享，按泄露类型在安全设置更换密码、重新生成恢复码或撤销令牌。共用设备用完从头像菜单 `Sign out` 退出。

## 3. 现在能做哪一步？

- [ ] 刷新个人主页，仍是自己的用户名；邮箱已验证，能找回账号。
- [ ] 能区分网页登录和[终端 Git 认证](Git.md)：前者够做前三课，不证明可以下载私有仓库。没有建库权限时先读课，不借用他人账号。

依据 GitHub.com 个人账号网页文档（2026-12-31 核对）：[注册](https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github)、[邮件验证](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/verifying-your-email-address)、[提交邮箱](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)、[双重验证](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication)。未实办账号；英文控件名可能变化，企业托管账号按组织流程办理。

[返回 LAB-001 · 创建练习仓库](../../labs/001-repository.md) · [返回课程目录](../../labs/README.md)
