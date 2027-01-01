# 教程配图

## 一、先看图，再核对证据

　　[首页矢量封面](images/start/team-cover.svg)与旧版导航插图保存在 `assets/images/start/`，均为本教程原创。封面上的代码、分支与检查图标代表协作环节，不代表实际人数、工具界面或官方认证。图片不显示时，可直接从[新手指南](../START_HERE.md)开始，或用[完整课表](../labs/README.md)续学。

- [一个助手和三个助手](images/start/solo-team.svg)：用同样三个页面对比依次开发和分工开发。图示只解释任务分配，不代表用时或提速倍数。
- [四个工具的关系](images/start/tools.svg)：以图书和借阅为例，展示两个助手和各自工作目录的对应关系。下方表示共享一个仓库，并不表示自动合并。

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

[六个助手的分工](images/library-demo/04-team.png)选用下方动图第一帧对应的原始截图，裁去底部后增加了连线和角色标签。分工依据[书屿交付记录](../cases/parallel-library.md)，A 还负责公共模块。左侧标注对应四个页面的导航入口，底部两位不开发页面。标注不是应用控件。

[借还数字对照图](images/library-demo/03-loan-counts.svg)是依据下方同一次实测绘制的教学示意图，不是应用截图。借出和归还的是同一本书。上行按本数算当前未还的书，下行按次数算所有借阅，含已归还的记录。

[借还动图](images/library-demo/02-borrow-return.gif)由本机浏览器运行 `4986fb7` 的书屿时截取的 7 个画面组成。使用应用自带的虚构数据，后期添加步骤、角色和重点框。A～D 对应[项目分工](../cases/parallel-library.md)，不是 Agent 实时操作录像或 Paseo 界面。

　　复测时先记下首页的「借阅中」和「累计借阅」。借出一本可借的书，两个数字都应加一。到图书页核对该书不可删除，到读者页核对借阅数量。归还后，前者恢复，后者仍比起点多一，最近记录显示「已归还」。具体数字随本机数据变化。

[启动应用](../apps/library-demo/README.md) · [集成测试记录](../cases/parallel-library.md)

[返回首页](../README.md) · [全部 50 课](../labs/README.md)
