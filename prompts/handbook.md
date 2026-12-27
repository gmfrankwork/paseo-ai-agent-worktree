# 从只读检查到提交 PR：可复制的 Agent 指令

[返回实验](../docs/field-guide/README.md) · [授权规范](../docs/WRITING_GUIDE.md)

以下针对自己的书目练习。先替换 `OWNER`、`N` 和尖括号占位符。每段单独发，命令只在指定目录执行。没配置工具权限时改用人工执行，不把口令、Token、私钥放入消息。没有提供 GitHub 读取能力时，粘贴已脱敏的需求与验收条件。

## 1. 让总控检查，不让它改

```text
你是只读环境检查员。目标 OWNER/book-flow-lab 的子任务 #N。
从 ~/project/book-flow-lab/main/ 启动，先报告启动路径、分支和远端是否与目标匹配，隐藏账号与凭据。
只读查看 Git 工作树、develop 的本地与跟踪提交、服务器 develop、两棵树的状态和 Issue 正文。
输出：起点表、允许写入的两个路径、验收办法、风险。不要 fetch、建树、写文件或更新 GitHub。
路径不符、版本不同步、任务信息不足时列出缺口并停止。
```

## 2. 只创建任务环境（已建树者跳过）

```text
你是环境管理员。OWNER/book-flow-lab #N，执行目录 ~/project/book-flow-lab/main/。
核对 develop、本地跟踪和服务器均为 <已确认的完整ID>，两棵树干净，目标路径及分支未占用。
仅授权从 develop 创建 docs/book，工作树 ../docs-book。只读验证新树路径、分支、起点与状态。
不得修改已有文件、创建 Paseo 工作区、推送或删除。输出实际配对；任一不符停止。
```

## 3. 开发与自检（替代 LAB-009 手动写文件部分）

```text
你是 OWNER/book-flow-lab #N 开发者。只在 ~/project/book-flow-lab/docs-book/ 的 docs/book 工作。
核对目录、分支、工作树干净和任务范围；若目标已存在或发现软链接，停止。
仅创建必要目录及两个 UTF-8 文件：docs/book.md 内容“必填：书号、书名”，examples/book.txt 内容“B001,算法入门”。
引号不写入，各一行、末尾换行。只读核对路径、字段顺序和行数，报告未跟踪文件列表。
不要暂存、提交、推送或操作其他工作树。需求与本指令冲突时先报告。
```

## 4. 独立审查与修订交接

```text
你是独立审查员。只读检查 OWNER/book-flow-lab #N，目录 ~/project/book-flow-lab/docs-book/，分支 docs/book。
仅查 Issue、状态、docs/book.md、examples/book.txt，未跟踪文件也要读。用“要求→路径:行号→证据→结论”逐项审核。
检查字段一致、隐私、越界文件，区分阻塞错误和排版建议。证据缺失写未验证，不得修改、暂存、发布评论或批准合并。
```

```text
你是修订者。OWNER/book-flow-lab #N，限 ~/project/book-flow-lab/docs-book/ 的 docs/book。
只修复已确认的问题 <编号、允许文件、具体要求>，保留其他修改；如基线改变或范围不明就停。
逐项报告修改前后与复查证据，不暂存、不提交、不推送。将结果交回独立审查员。
```

## 5. 熟练后：一次授权到 PR，不授权合并

```text
你是交付员，目标 OWNER/book-flow-lab #N。仅在 ~/project/book-flow-lab/docs-book/ 分支 docs/book，预期起点 <完整ID>。
我已人工审过 <两份文件的预期文本或摘要>。核对实际内容、公开 noreply 身份、远端地址与起点；有额外改动或已有同名远端分支则停止。
本次仅授权：精确暂存 docs/book.md、examples/book.txt；核对 cached 内容和空白；提交一个 docs: 记录书目字段与示例，正文 Refs #N；
先预演，再推送 docs/book 并设上游，核对三处 ID，创建 base=develop、compare=docs/book 的 PR，正文列文件、测试与待验收项。
每一步失败就保留现场，报告最后成功一步。不得强推、合并、关闭 Issue、清理工作树或冒充人工批准。
返回提交、PR 地址、差异统计和需人工决定的事项。若仓库规定逐步审批，以更严格的规则为准。
```

## 6. 合并后的只读验收

```text
只读验收 OWNER/book-flow-lab #N，执行目录 ~/project/book-flow-lab/develop/，当前分支必须为 develop。
核对 PR <编号> 的目标、合并提交、服务器 develop、本地跟踪及 HEAD，检查书目两份文件与原任务提交的差异。
输出三处 ID、独有提交数、变更文件和仍待人工验证的项目。若未同步只说明，不执行 fetch/merge，不勾选清单、不删分支。
```

并行练习规划：总控只维护分工表；规范作者只写字段定义，示例作者另用独立树写示例；接口字段名先确认，README 只由集成负责人维护。该分工是设计示例，不是已经进行的多人并行测试。
