# 结业案例｜“跳到主要内容”要等几个任务？

[第 36 课](../labs/036-board.md) · [第 41 课](../labs/041-local-checks.md) · [第 46 课](../labs/046-contracts.md) · [结业评分](../labs/050-capstone.md) · [交接卡](../prompts/graduation.md)

在「书屿」四页试一次：不用鼠标，如何跳过重复的导航直达正文？交付只需要改四份 HTML 和一份 CSS。我们用它检验三个不同判断：哪些工作能并行，哪些检查能证明用户确实用得上，哪些决定仍然要等人批准。

## 一、先看进度分母，再决定派谁

打开[父任务 #54](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/54)和[里程碑 #1](https://github.com/gmfrankwork/paseo-ai-agent-worktree/milestone/1)。创建后，父任务有 7 个子项，里程碑有 8 条开放 Issue，因为父任务本身也加入了里程碑。一个是层级，一个是交付范围。你现在看到的进度可能已经不同；用[离线快照](../tools/README.md)可以还原当时的 0/7。

- 所有子项显式指定负责人、里程碑和标签。`course:p1`、`course:p2` 是我们的团队约定，不会让 GitHub 自动排程。一个账号负责多张卡，不代表同一个 Agent 写了所有文件。
- 起初子项类型为空。给 #58 单独设置 `Task` 后回读，`accessibility` 和 `course:p1` 两个标签仍在。类型不替代标签。
- 读取 Projects 时，GitHub CLI 提示缺少 `read:project`。没有扩权、创建看板或改其他项目。使用 Issues、里程碑和依赖完成主线；[可选看板](../labs/036-board.md)是练习说明，不是本轮实测结果。
- 批量创建时，一次本地 JSON 解析失败。重查远端发现七张卡都已存在，且编号顺序与提交请求顺序不同。没有重试创建，而是依据标题、编号和 API 返回的对象 ID 建立关系。**客户端报错不证明服务器没有完成写入。**

## 二、真实派工：开发和验收不共用写入目录

共同起点 `2a73af6`，本地 Git 建树，Paseo 分别接入已有工作树。总控分两批派发 A/B/C 和 D/E/F，同一批中的 Agent 独立处理自己的任务。另有总控的集成工作树与独立只读审核工作树。下面列的是这次检查的版本，不是各分支永久固定的位置。

| 角色与任务 | 文件归属 | 分支、核验版本与 PR |
|---|---|---|
| A #58 | 四页 HTML，链接与目标 | `feature/demo-links` · `df12355` · [#62](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/62) |
| B #56 | 公共 CSS，焦点样式 | `feature/demo-access` · `c1fc0b3` · [#63](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/63) |
| C #57 | 检查脚本、说明与只读 CI | `ci/course-checks` · `ecbffb8` → `9d237a9` · [#64](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/64) |
| D #55 | 第 36～40 课 | `docs/project-labs` · `3cbb733` · [#65](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/65) |
| E #60 | 第 41～45 课 | `docs/pipeline-labs` · `f6c076a` · [#67](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/67) |
| F #59 | 第 46～50 课 | `docs/dispatch-labs` · `d32b1d3` · [#66](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/66) |
| G #61 | 工具、目录、案例、候选验证 | `docs/graduation` · 总控统一协调 |

实际查询 [#61](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/61) 的 `blocked_by` 得到 #58、#56、#57。A 和 B 可以并行，因为双方先约好 `.skip-link` 和 `#main-content`；G 能预先写工具、试拼候选，但上游没验收，不能宣称正式集成完成。三组教材也需要合在一起查链接，不能只看各自分支。

[调度器](../tools/README.md)里的两槽示例只截取 A/B/C/G，输出 A、B 是排班练习。真实派发由总控通过 Paseo 创建独立 Agent，不是 JSON 自动跑出来的；这轮没有测提速倍数。

## 三、验收两个容易误判的绿灯

**代码检查通过，键盘能用吗？** C 的[首次检查](https://github.com/gmfrankwork/paseo-ai-agent-worktree/actions/runs/52454385897)成功。独立审核仍发现目录外文件可能被读取，图片也可能冒充下一课链接。C 修正后[重新运行](https://github.com/gmfrankwork/paseo-ai-agent-worktree/actions/runs/52455782275)成功。两次目标都是 35 课，不验证后加的课，也不运行浏览器。审核还发现调度器漏检文件和目录前缀冲突、进度工具只按编号识别任务；修订后按规范化路径判冲突，仓库名与编号共同标识任务。

**焦点框有尺寸，就代表读者能看见吗？** 最初测试只看矩形，忽略了 `clip-path` 裁剪；另一个旧版预览端口也已被占用。舍弃这轮数据，不终止未知进程。改用系统分配的回环端口，检查裁剪、可见位置与中心命中，再按真实键盘顺序验证。

| 素材 | 实测范围 | 结果 |
|---|---|---|
| 原版 → A+B → 原版 | Chrome，320 和 1366 像素，四页各三轮，全新浏览器上下文 | 原版没有跳转；候选初始隐藏，Tab 显示，Enter 聚焦正文并更新锚点，页面无横向溢出；切回原版无新入口。 |
| 独立审核 A+B | Chrome，375 和 1280 像素，四页 | 跳转后再 Tab，依次能到首页办理借还、添加图书、添加读者、新增借阅。 |

A+B 预检时的应用目录树为 `5a167323c4a2415f852c140e4a068ec5e5da3491`。加入结业 CSS 练习说明后，只有该目录的 README 改变，树变成 `094e0705770a8018b5b8dff393b90d4d9548cb2c`。在含完整历史的候选仓库根执行 `git rev-parse HEAD:apps/library-demo` 看整棵树；执行 `git diff 2a73af6 HEAD -- apps/library-demo` 核对四页、公共样式与说明。结业练习只复用四页和样式，不复制新版说明，不能要求它与新版整棵目录树相等。

独立审核在无远端练习仓库复用了 A/B 成果，验证两棵树、各自提交、先快进 A 再合入 B 的步骤。静态检查分别检出 JS 语法错误和断链，恢复后再次通过。漏件练习的三次 HTTP 探针为 `200/200/200 → 200/404/404 → 200/200/200`：只看首页状态会漏掉中间的故障。

## 四、交给下一位读者

请从 [LAB-050](../labs/050-capstone.md) 取旧版应用，在全新练习库完成自己的实现。不复制这个案例的测试结论。把你自己的提交号、八行键盘结果、遗漏项及是否建议放行填进[交接单](../prompts/graduation.md)。

本次没有启用 Pages、没有验证屏幕阅读器或其他浏览器、没有组织陌生初学者盲测。独立 AI 审核不是人工批准，本机切回旧站点也不是线上回滚。正式合并、发布与任务关闭应另查对应记录。
