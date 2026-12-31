# 教程配图

## 一、先看图，再核对证据

　　首页的封面、规模徽章、学习入口、六步路线和八篇图标是为本教程绘制的原创插图，保存在 `assets/images/start/`，不代表工具界面或官方认证。图片不显示时，可直接从[新手指南](../START_HERE.md)开始，或用[完整课表](../labs/README.md)续学。书屿案例与本轮改版不是同一次实验。

　　[协作总览](images/collaboration/overview.png)是本教程新绘的示意图，聚焦四位开发者的交付路径，省略了记录者和返工分支。它不是软件截图。图中的 PR 是合并请求，不是已经合并的标志。

## 二、v1.0.3 首页改版：目录、状态与分支

　　以下三张图来自[v1.0.3 任务 #81](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/81)的实际命令输出。采集时只选本轮任务，目录仅显示末段，省略主机、会话、绝对路径等字段。将筛选结果排成三列，在 xterm.js 终端中着色后截图。图上方为数据来源，不是未经处理的终端原文，也不是 Paseo 桌面截图。

1. [工作区清单](images/collaboration/01-workspaces.png)：Paseo CLI 0.23.2 的 `paseo workspace ls --json`，按工作目录筛选，显示目录末段、隔离类型、工作区名称。
2. [并行状态](images/collaboration/02-parallel.png)：同一轮 `paseo ls -g --json` 按任务标签筛选，显示目录末段、状态和会话标题。图中配图与预审是本轮的两个真实任务，不是早期书屿开发的四个 Agent。预审针对改版前的阅读路径，不是对尚未完成的图做验收。
3. [工作树登记](images/collaboration/03-worktrees.png)：`git worktree list` 中本轮三行，显示目录末段、当时检出的短提交号和分支。提交之后编号会变化。

　　自己核对时，在个人练习库打开对应工作区，按[第 18 课](../labs/018-existing-worktrees.md)确认路径与分支，再按[第 20 课](../labs/020-monitoring.md)查看任务状态。无需运行全局查询或公开原始清单。两个任务同时运行只证明状态在这一刻重叠，不等于两个任务都通过了验收。

## 三、书屿：公开交付记录与应用截图

- [四份已合并的开发 PR](images/collaboration/04-pull-requests.png)：Chrome 截取 GitHub 的[公开筛选结果](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pulls?q=is%3Apr+is%3Amerged+created%3A2026-12-28+in%3Atitle+feat)，裁去无关列并遮盖账号。看编号、标题和合并标记，不能只凭列表推断并发。
- [审核意见](images/collaboration/05-review.png)：Chrome 截取 [Issue #17 复审记录](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/17#issuecomment-8135896304)正文。记录里有已修复的问题，也有交回开发者的下一项工作。截图保留当时的判断，后续以实际提交为准。

　　第三方软件界面及名称的权利归各自权利人；相关范围见[版权说明](../LICENSE-DOCS.md)。

[书屿首页截图](images/library-demo/01-dashboard.png)来自 v0.2.0 静态应用解压后的 Chrome 回归测试，使用示例数据，已缩小到 820 像素宽。页面日期和统计值随运行时间、本地数据变化。

[启动应用](../apps/library-demo/README.md) · [集成测试记录](../cases/parallel-library.md)

[返回首页](../README.md) · [全部 50 课](../labs/README.md)
