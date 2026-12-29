# 两个 PR 都显示可合并，为什么一个跑不起来？

[父任务 #37](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/37) · [从第 30 课开始](../labs/030-same-line.md) · [角色交接卡](../prompts/integration-order.md)

我们让两个 Agent 从同一行规则出发：原来每人最多借 **3 本、14 天**。A 把期限延长到 21 天，B 把上限提高到 5 本。两人都完成了自己的字段修改。还有一个不容易看出的依赖：B 的提示文字要调用 A 提供的判断函数。

**先预测**：如果先合 B，会先看到 Git 冲突，还是运行错误？只选 A 的整行解决冲突，借阅提示能加载，是否就算正确？

## 1. 一次真实的 GitHub 集成

本轮在专用目标 `lab/033-integration` 完成，样例只有三个 CommonJS 文件，不是书屿应用的功能更新。`develop` 提交 `ac122cb` 上另建了实验起点 [c26d53b](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/c26d53b6b6d1c08fc0f619fc5a0ea9db17548a91)。A 与 B 分别在两棵独立 Worktree 里开发。下表的编号来自真实仓库；复现时用自己的版本。

| 时点 | 观察 | 总控决定 |
|---|---|---|
| [B #42](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/42) 先开，A 的 [#43](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/43) 后开 | B `735fd4e` 和 A `f9a4ede` 针对原目标都显示 `CLEAN`。B 能通过语法检查，但实际加载 `summary.cjs` 报缺少 `./can-borrow.cjs` | 不按 PR 编号排队。先合已有独立测试的提供方 A，详见[合并前记录](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/42#issuecomment-8171915160) |
| A 合入，目标移到 `8947fb8` | B 状态从计算中的 `UNKNOWN` 变为 `DIRTY / CONFLICTING`，Git 在 `lab-demo/policy.cjs` 检出内容冲突 | 先核对 Git 远端分支。查询中 PR 的基线字段一度仍显示旧值，不据此选版本 |
| B 交回写权，C 接管 B 的工作树 | C 从 `735fd4e` 合入固定目标 `8947fb8`，观察三个阶段。退出后恢复原 HEAD 和干净状态，重试后产生双父提交 [899225c](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/899225c4967ac49f06959d829165cabfc6cc3aae) | 普通推送到 B 的原分支，仍使用 #42，不另开修复 PR |
| D 独立复核 | D 导出固定版本，核对父节点、变化范围、运行结果和两种错误解法。#42 回到 `CLEAN / MERGEABLE` | 重新核对目标和 head，按[复核记录](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/42#issuecomment-8171976666)仅合入实验目标 |
| 实验目标更新为 [b656d24](https://github.com/gmfrankwork/paseo-ai-agent-worktree/tree/b656d2416c595dc950d11ff73eb3f6d3c1fa3a11/lab-demo) | 父提交依次为 `8947fb8`、`899225c`，文件树与修复版完全一致 | 总控在合并结果上再次验证 21 天、5 本和四个输入，全部通过 |

## 2. 为什么不能直接点“接受当前版本”？

这里特指 **C 在 B 分支执行普通 merge，把已含 A 的目标合进来**。从目标侧预演合 B 时，第二、三行的角色会换位。不要把 ours 永久记成某个人。

| Index 阶段 | 版本 | days | limit |
|---|---|---:|---:|
| `:1` | 共同祖先 | 14 | 3 |
| `:2` | 当前 B | 14 | 5 |
| `:3` | 合入的目标，含 A | 21 | 3 |
| 手工解决 | 保留两条需求 | **21** | **5** |

同一次合并里，`policy.cjs` 为 `UU`（双方修改，尚未解决），`can-borrow.cjs` 已自动加入暂存区。只手工解决一处，不等于合并提交里只有一份文件。第一次退出合并前工作树是干净的，不能据此推断退出能找回任意未提交工作。

## 3. 测试要能抓住两种错误解法

`n` 是当前已经借出的本数。若只保留 A，借了 3 本就会显示已满；若只保留 B，数量测试全过，借期却仍为 14 天。D 在隔离目录里分别替换策略验证过，两种退化都能被断言发现。

| 断言 | 预期 |
|---|---|
| 策略字段 | `days === 21` 且 `limit === 5` |
| 已借 2、3、4 本 | 均为「可借」 |
| 已借 5 本 | 「已满」 |

## 4. 对照实验：把顺序反过来

GitHub 只走了 A → B。另一种顺序和下面的对照在**无远端沙盒**实测，不是第二次远端合并。环境为 macOS、Git 2.50.1、Node.js 24.22.3。

| 本地顺序 | 合入第一方后 | 合入第二方时 | 解决并测试后 |
|---|---|---|---|
| A → B | 判断函数可运行，上限仍为 3 | 同一行冲突 | 21 天、5 本 |
| B → A | 语法检查通过，加载缺少模块 | 同一行冲突 | 21 天、5 本 |

两次本地合并产生不同提交，但完整快照相同。沙盒没有教材文件，所以与远端比较时只比 `lab-demo` 子树。两个方向与 GitHub 最终版的该子树都是 `8039d8d`。最终一致并不表示每一步都适合交给使用者。

## 5. 自己试一次

先检查[脚本源码](../labs/integration-order.sh)，在包含本批教材的本地仓库根目录执行。需要 Bash、Git 2.31+、Node.js 18+。`replay` 每次只在新建临时目录中写入并保留现场，无需 GitHub 登录。

```bash
bash labs/integration-order.sh replay
```

输出中每种顺序都会有两次预期冲突：观察后退出一次，再重试解决。以最终 `PASS` 和退出码 0 为准。若中途失败，记下临时路径与最后一条输出，检查版本、状态和权限，不把恢复命令粘贴到日常仓库。想亲自操作请用 [LAB-030](../labs/030-same-line.md) 的 `prepare` 在新目录开始。脚本不会创建真实 PR，也不能替代独立审核。
