# 从 Issue #3 到 PR #4：一项任务留下了哪些证据？

[学习路线](../docs/field-guide/README.md) · [正式父任务 #2](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/2) · [子任务 #3](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/3) · [审核与合并 #4](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/4)

**先看结果。** 在 GitHub 打开 [89719f5 的固定快照](https://github.com/gmfrankwork/paseo-ai-agent-worktree/tree/89719f5)，新增的是编写规范和实验模板，不是整套教材。父任务要求完整教材，子任务只交付两份文件。两者的验收范围不能互换。

## 一、先把环境和写入范围分开

| 当时的工作区 | 目录 → 分支 | 谁负责什么 |
|---|---|---|
| 00｜项目总控 | main/ → main | 读任务、核对起点，获授权后建树 |
| 01｜开发集成 | develop/ → develop | 检查上游并快进，不直接开发 |
| 02｜Git Worktree 教程 | docs-git-worktree/ → docs/git-worktree | 保留早期草稿，不参与 #3 提交 |
| 03｜教程规范 | docs-writing-guide/ → docs/writing-guide | 只写 docs/WRITING_GUIDE.md 与 labs/LAB_TEMPLATE.md |

项目总控先确认目标分支与目录没有被占用，再从 develop 的 `7721040` 创建任务树。在 Paseo 同一项目里选择已有 worktree，核对启动路径后再给写入权。AI 消息的标题不能代替实际目录检查。

第一版 410 行没有单独提交。这是过程记录，不是可取回的 Git 快照。第二轮针对三点修订：统一三位实验编号并兼容旧编号，补上 Paseo 真实案例，写明分阶段授权。最终 282 + 151 = 433 行。

## 二、同一次开发为什么有四个文件数快照？

| 时点 | 工作目录中的项目文件 | Index | HEAD | 判断 |
|---|---:|---:|---:|---|
| 写完未 add | 5 | 3 | 3 | 两个新文件尚未跟踪 |
| 只 add 规范 | 5 | 4 | 3 | 此时提交会漏模板 |
| 再 add 模板 | 5 | 5 | 3 | 先看 cached diff |
| 提交完成 | 5 | 5 | 5 | 暂存区没有被清空 |

数字排除 .git 元数据，不能直接拿任意目录的文件总数作验收。用 [暂存实验](../labs/009-index.md) 的比较方法看路径和内容。此次新增对象为 1 个 Commit、3 个 Tree（根、docs、labs）、2 个 Blob；若内容已存在，Git 可以复用对象。

## 三、如何证明不是把分支合反了？

```mermaid
flowchart LR
  A[e191443] --> B[bffbf99 · main]
  A --> C[7721040 · PR 1]
  B --> C
  C --> D[7f8ee35 · 文档]
  C --> E[89719f5 · PR 4]
  D --> E
```

图中箭头表示开发时间推进。GitHub 选择 `base: develop ← compare: docs/writing-guide`。第 139 行 Mermaid 中文换行建议标记为非阻塞；提交 Review 后状态为 COMMENTED，而非 APPROVED。Checks 为零不代表通过测试。

**历史只读复核，执行目录：正式项目已获取完整历史的 `~/project/paseo-ai-agent-worktree/develop/`。** 没有本仓库时直接看上方网页，不在练习库套用这些 ID。以下命令不切换分支，不要求任务树存在。

```bash
git show -s --format='%h %p %s' 89719f5
git diff --stat 7721040 89719f5
git diff --exit-code 7f8ee35 89719f5
git rev-list --left-right --count bffbf99...89719f5
```

第一条只显示短 ID、父提交及标题。两个父提交依次是 `7721040`、`7f8ee35`。从第一父提交看新增两份文件；与第二父提交对比没有差异，返回 0。最后为 `0 3`：主线之外还有第一次合并、开发提交、本次合并。若提示对象未知，检查是否浅克隆或仓库选错；不要修改历史。

## 四、为什么本地没有 docs 和 labs？

| 时间点 | 本地 develop | 本地 origin/develop | GitHub develop | 文件 |
|---|---|---|---|---|
| 网页刚合并 | 7721040 | 7721040 | 89719f5 | 未出现 |
| 后台已获取 | 7721040 | 89719f5 | 89719f5 | 仍未出现 |
| 本地快进后 | 89719f5 | 89719f5 | 89719f5 | 两份都在 |

用户尚未手动获取，状态已显示 `behind 2`。本次引用日志有 `fetch origin --prune (paseo background fetch)`。这能说明该次更新来源，不能推断固定时间间隔。一次核对仍显示 `0 2`、目录不存在，说明只跑了检查还没完成快进；执行快进后变为 `0 0`。详见 [同步实验](../labs/012-sync.md)。

## 五、三个“完成”不等价

1. PR Merged：目标分支已更新，`Refs #3` 保留引用，没有替代任务验收。
2. 子任务 Closed：验收章节 18/18；截图当时显示正文 18/73，另外 55 个框分布在交付文件和真实案例章节。不是 55 个新增子任务，也不应为满格盲勾。
3. 当时父任务 Sub-issues 1/1：只统计当时已建立关系的子任务。添加新任务后分母会变。

删除 GitHub 任务分支后，本地旧跟踪引用曾短暂保留，随后显示 `gone`。这次没有直接证据证明清理由哪个进程触发。四个原工作树当时仍在。**不要把后续的隔离清理练习当作该项目已删除工作区的记录。**
