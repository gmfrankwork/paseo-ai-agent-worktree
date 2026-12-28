# 协作规则与「书屿」开发契约

## 1. 通用规则

1. 先读任务和本轮授权。核对工作树根目录、当前分支、起始提交、已暂存、未暂存及未跟踪内容。与任务不符时保留现场，报告差异，不切分支补救。
2. 一个文件同时只有一位写入者。仅在获准的目录和文件内工作，尊重已有修改；跨边界需求交总控协调。工作树共享 Git 引用和部分配置，不是权限沙箱。
3. 默认只读。写文件、暂存、提交、推送、开 PR、合并、发布分别需要明确授权；可在指令中逐项列明，不能自行推断后续权限。禁止擅自改配置、清理、覆盖、改写历史、关闭任务或派生智能体。不要操作其他工作树。
4. 任务分支通常从负责人指定的 `develop` 提交出发，向 `develop` 发起 PR；不得直推 `main` 或 `develop`。仅暂存获准路径，逐项检查暂存差异、空白错误和提交身份。人工决定合并；发布另行授权。
5. 报告任务、分支、起点、实际文件、测试环境与结果、未验证项、阻塞原因和下一步；有提交或 PR 才附标识。不得公开私人路径、邮箱、凭据或会话标识。教程遵循[编写规范](docs/WRITING_GUIDE.md)和[实验模板](labs/LAB_TEMPLATE.md)。

## 2. #12 的分工与交接

**历史边界：此次启动时由总控通过提示词下发共享契约，不是自动加载本文件。** 六棵树都从 `0c42d6f` 建立，本文件由文档任务随后整理。复现实验时请主动传递同版本全文并要求回读，不能假定某个工具会自动发现它。本节记录约定，不是对当前会话的操作授权。

开发路径均相对 `apps/library-demo/`。只有对应行的开发者可写该行文件。

| 任务 | 工作树 / 分支 | 唯一写入范围 |
|---|---|---|
| A #13 首页概览与公共层 | `feature-home/` · `feature/home` | `index.html`、`css/common.css`、`js/common.js`、`js/dashboard.js` |
| B #14 图书管理 | `feature-books/` · `feature/books` | `books.html`、`css/books.css`、`js/books.js` |
| C #15 读者管理 | `feature-readers/` · `feature/readers` | `readers.html`、`css/readers.css`、`js/readers.js` |
| D #16 借阅管理 | `feature-loans/` · `feature/loans` | `loans.html`、`css/loans.css`、`js/loans.js` |
| E #17 独立审核 | `review-library/` · `review/library` | 无；只读已提供的提交与证据，报告给总控 |
| F #18 教程 | `docs-parallel-labs/` · `docs/parallel-labs` | 根 `README.md`、根 `AGENTS.md`、`apps/library-demo/README.md`、`labs/` 下 014～025、`cases/parallel-library.md`、`prompts/parallel.md` |

B/C/D 缺公共文件是预期现象，不复制或补写 A 的文件。获准时可在各自唯一临时目录使用模拟实现自测，绝不提交模拟文件。总控维护进度、组织独立审核与集成测试。仅 A～D 原开发授权涉及：核对 GitHub noreply 身份、检查 `git diff --cached --check`、标题 `feat: 中文说明`、正文 `Refs #实际子任务号`、仅推送自己的功能分支并向 `develop` 开 PR，说明公共依赖、已测和未测项。不把这些权限转给审核者或作者。

## 3. 页面与视觉契约

- 原生 HTML、CSS、JavaScript，简体中文，无构建、外链或外部依赖。通过同源静态服务器访问。四个页面标题按上表；都加载 `css/common.css`，先以 `defer` 加载 `js/common.js`，再以 `defer` 加载本页脚本。
- 页面放置 `<div id="shell"></div>`，随后是 `main.main`，其内 `header.page-head` 包含 `h1` 与主要按钮。A 按路径向 `#shell` 注入固定侧栏、图标、当前选中态及移动端导航。
- A 提供 `.btn`、`.btn.primary`、`.panel`、`.table-wrap`、`.muted`、`.badge`，表格、输入框、选择框和对话框基础样式，变量 `--ink`、`--muted`、`--accent`、`--line`。子页样式限定作用域。
- 「书屿」采用深墨绿侧栏、浅暖灰底、森林绿主色、琥珀点缀和细线 SVG 图标。首页有原创书本与植物 SVG、统计和最近借阅；子页有搜索筛选、列表、空态、原生 `dialog` 表单和错误提示。适配移动端，不用 emoji、假控件或调试文案。

## 4. 数据与行为契约

A 提供同步全局对象 `window.Library`：`read()` 返回最新状态；`update(fn)` 重新读取最新状态，调用同步回调原地修改，成功才持久化，失败抛出含中文消息的 `Error` 且不保存，子页捕获并展示；`id()` 返回唯一字符串。字段清单如下，不是可直接导入的数据：

```text
books[]   : id, title, author
readers[] : id, name
loans[]   : id, bookId, readerId, bookTitle, readerName, borrowedAt, returnedAt
```

1. 存储键 `shuyu.library.v1`。首次访问任一页初始化至少六本书、四位读者和含已还、未还的虚构记录。空数组不能触发重新填充；数据损坏时不能覆盖。
2. 所有标识为字符串，时间为 ISO 字符串，`returnedAt` 为 `null` 表示「借阅中」，归还后为「已归还」。记录保存书名和读者姓名快照，已还对象删除后历史仍可读。
3. D 在更新时检查书、读者存在且该书无未还记录，只能归还一次。B/C 删除前确认，有未还记录时拒绝，已还则允许。不能仅靠按钮禁用保护规则。
4. 用户输入去首尾空白并限长，动态文本用 `textContent` 或可靠转义。每页通过 `Library.read()` 读取，`pageshow` 及其他标签页的 `storage` 变化时刷新。此约定不保证跨标签并发写入具有事务隔离。
