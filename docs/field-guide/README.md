# 图书管理练习｜从空仓库到第一份可审核的书目说明

**终点**：在自己的 GitHub 练习库创建父子任务，交付 `docs/book.md` 和 `examples/book.txt`，通过 PR 集成到 develop，证明 main 未改动。本次练习不实现借阅接口，不需要运行数据库。正式项目的两份文件是教程规范与模板，练习故意换成更小的书目示例。

## 选入口

- **第一次操作**：从 001 顺序完成。浏览器打开自己的 GitHub，不要在案例仓库点写入按钮。
- **手上已有多个工作树**：先读 006、007 的只读检查。切勿照抄写入步骤到现有仓库。
- **只想排查同步问题**：直接读 [三次快照](../../cases/issue-3.md) 和 [FAQ](../../faq/field-guide.md)。
- **想让 AI 做重复劳动**：先读 [授权模板](../../prompts/handbook.md)。不使用 AI 也可完成 Git 主线。

## 准备环境

macOS 示例：打开“应用程序 → 实用工具 → 终端”，每次粘贴一组；不要复制提示符。任意目录执行 `git --version`，本课按 Git 2.31+ 编写。没有 Git 时先按 [Git 安装说明](https://git-scm.com/downloads) 安装。用 [GitHub 认证指南](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github) 配置 HTTPS 凭据助手或已有 SSH。网页已登录不代表终端已经认证。Paseo 使用已有主机连接和无配置 Agent，无需自定义架构师、插件或专用模型。

所有短 ID、界面语言、时间、任务编号均以自己的结果为准。`~/project/book-flow-lab/` 是**练习容器**，不是 Git 仓库。遇到命令报错、意外文件、分支名不符就停，记录最后一步和脱敏输出，不运行强制清理。

## 连续实验目录

历史草稿 LAB-01～06 在此按同一主题补齐为三位编号，并非第二套实验。

1. [LAB-001 · 建一个能开始实验的 GitHub 仓库](../../labs/001-repository.md)
2. [LAB-002 · 制造可解释的分支差异](../../labs/002-branches.md)
3. [LAB-003 · 让 develop 收到 README](../../labs/003-first-pr.md)
4. [LAB-004 · 只克隆一次，读懂 origin](../../labs/004-clone.md)
5. [LAB-005 · 从 main 建立平级 develop](../../labs/005-add-worktree.md)
6. [LAB-006 · 拿证据证明共享与隔离](../../labs/006-isolation.md)
7. [LAB-007 · 在 Paseo 接入已有工作树](../../labs/007-paseo.md)
8. [LAB-008 · 把图书需求拆成可验收的任务](../../labs/008-issue.md)
9. [LAB-009 · 用两份文件观察工作目录、Index 和 HEAD](../../labs/009-index.md)
10. [LAB-010 · 保护提交身份，创建并推送原子提交](../../labs/010-publish.md)
11. [LAB-011 · 发起 PR、逐行审核并合并](../../labs/011-review.md)
12. [LAB-012 · 从远端合并到本地快进](../../labs/012-sync.md)
13. [LAB-013 · 关闭子任务，区分四个清理对象](../../labs/013-cleanup.md)

## 途中可以停在哪里？

| 检查点 | 留下的证据 | 下次从哪继续 |
|---|---|---|
| 第一次 PR 后 | 两份 README 相同，develop 多出合并提交 | 004 |
| 双工作树就绪 | 公共目录相同，Index 路径不同 | 007 |
| 提交之前 | 两个新增文件、开发树之外无变化 | 010 |
| 远端已合并 | PR 已 Merged、合并提交号 | 012 |
| 收尾 | 本地与远端一致，子任务关闭，清理范围有记录 | 阅读案例 |

[目录设计对比](worktrees.md) · [完整案例](../../cases/issue-3.md) · [独立验收表](verification.md) · [编写规范](../WRITING_GUIDE.md) · [实验模板](../../labs/LAB_TEMPLATE.md)
