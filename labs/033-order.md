# LAB-033｜两种集成顺序与复测

[全部 50 课](README.md) · 上一步：[LAB-032](032-dependency.md)

## 1. 实验基本信息
LAB-033 · 两种集成顺序与复测｜进阶：比较合并历史与文件快照。终端准备 5 分钟、操作 20 分钟，不含安装。最终文件一样，先合谁还重要吗？本课只在本地模拟，不操作线上合并。

## 2. 学习目标
1. 从同一起点各做一次 A → B、B → A，记录第一步能否运行和第二步冲突的位置。
2. 独立验证两份最终内容，区分提交和树，并指出何时要重审真实拉取请求（Pull Request，PR）。

## 3. 实验前置条件
先理解[冲突处理](031-resolve.md)和[依赖验证](032-dependency.md)。本地用 macOS 或 Linux、Bash、Git 2.31+、Node.js 18+，需读教程库、写临时目录；无需账号、网络或 AI。第 7 节的线上复核另需仓库读取权限。

## 4. 实验开始前的状态
在教程库根目录打开 Bash，按 [LAB-032 第 4 节](032-dependency.md) 的只读命令确认位置、版本和脚本，记录分支和已有改动。缺工具或脚本就停。只在本次新沙盒的 `base/` 做合并，不改源工作树、不推送。

## 5. 相关概念与工作原理
树（Tree）记录文件名、模式和内容等快照；提交（Commit）还记录父提交等信息。`--no-ff` 禁止快进（Fast-forward），即便第一步只需移动分支指针，也创建合并提交，便于回看中间态。第二轮若从第一轮终点开始，Git 已包含双方，根本测不到反向顺序。

## 6. 实验操作步骤
### 6.1 创建新沙盒并核对输入
Bash、教程库根目录，运行[脚本](integration-order.sh)的 `prepare` 模式，只创建练习环境：

```bash
root=$(bash labs/integration-order.sh prepare) && printf '%s\n' "$root"
```

只接受一个新的绝对路径。同一 Bash、教程库根目录，`-C` 指定 Git 的操作目录，`^` 取父提交：

```bash
git -C "$root/base" worktree list; git -C "$root/base" remote
for d in base a b; do git -C "$root/$d" status -sb -uall; done
git -C "$root/base" rev-parse seed task/a^ task/b^
for t in task/a task/b; do git -C "$root/base" diff seed "$t" -- lab-demo; done
```

应无远端，`base/ → seed`、`a/ → task/a`、`b/ → task/b` 均干净，`seed` 和两个父提交的 ID 相同。审阅差异：A 只改 21 天并新增 `can-borrow.cjs`，B 只改上限 5 并新增依赖 A 的 `summary.cjs`。记录两端 ID，任何不符即停。

### 6.2 建立两个独立目标
同一 Bash、教程库根目录，进入刚核对的主树。`switch -c` 创建并切换，`branch` 只创建；都显式指定 `seed`。

```bash
cd "$root/base" && git switch -c order-ab seed && git branch order-ba seed
```

后续第 6 节在同一 Bash 的 `base/` **逐行**执行。除指定冲突和缺模块外，任何错误都停。`--no-edit` 使用默认合并说明。

### 6.3 先 A 后 B
Bash、`base/`，首行只读确认路径、干净的 `order-ab` 和三个相同 ID。确认后才合 A，用 `node -e` 运行短程序检查中间态，最后合 B：

```bash
pwd; git status -sb -uall; git rev-parse seed order-ab order-ba
git merge --no-ff --no-edit task/a
node -e "console.log(require('./lab-demo/policy.cjs'), [2,3].map(require('./lab-demo/can-borrow.cjs')))"
git merge --no-ff --no-edit task/b
```

第一步应成功；看到 21 天、上限 3、`[true, false]`（2 可借、3 已满）才执行末行。B 的摘要此前还不存在。末行应报告 `CONFLICT`（冲突），此时不要切换分支。

### 6.4 两轮共用：核对、裁决、复测
Bash、`base/`，每次第二个合并停下后，只读核对当前分支、待合入提交 `MERGE_HEAD`、冲突和暂存结果：

```bash
git status -sb -uall; git rev-parse MERGE_HEAD; git diff; git diff --cached --stat
```

| 当前分支 | 待合入 | `policy.cjs` 当前侧 → 来侧（天数/上限） | 已暂存新增 |
|---|---|---|---|
| `order-ab` | B | 21/3 → 14/5 | `summary.cjs` |
| `order-ba` | A | 14/5 → 21/3 | `can-borrow.cjs` |

> [!CAUTION]
> 下步覆盖冲突文件。只允许 `lab-demo/policy.cjs` 一处 `UU`（双方修改），其余必须符合表格且无个人修改。确认双方原文可从第 6.1 节固定提交恢复；有额外内容立即停，先另存并核实备份。

Bash、`base/`，二者改的是同一行，不能整行选一侧。写回双方要求，以 LF 换行，仅暂存裁决文件：

```bash
printf '%s\n' 'module.exports = { days: 21, limit: 5 };' > lab-demo/policy.cjs && git add -- lab-demo/policy.cjs
```

Bash、`base/`，只读复核暂存差异和空白，再用严格断言验证实际文件：

```bash
git diff --cached --check && git diff --cached; git status -sb -uall
node - <<'JS'
const check = require('node:assert/strict');
check.deepEqual(require('./lab-demo/policy.cjs'), {days:21, limit:5});
check.deepEqual([2,3,4,5].map(require('./lab-demo/summary.cjs')), ['可借','可借','可借','已满']);
console.log('规则和摘要通过');
JS
```

仅有策略修改和表中新增、无未暂存或未跟踪内容、无报错且打印通过后，在 Bash、`base/` 保存合并：

```bash
git commit --no-edit && git status -sb -uall
```

须只剩当前分支行。第一轮去第 6.5 节；第二轮直接去第 6.6 节。

### 6.5 先 B 后 A
Bash、`base/`，切到预留分支。先核对干净的 `order-ba` 和两行相同的 ID，再逐行合并和检查：

```bash
git switch order-ba
git status -sb -uall; git rev-parse HEAD seed
git merge --no-ff --no-edit task/b
node -e "console.log(require('./lab-demo/policy.cjs')); require('./lab-demo/summary.cjs')"
git merge --no-ff --no-edit task/a
```

B 能合入，策略为 14 天、上限 5，但加载摘要应报 `Cannot find module './can-borrow.cjs'`（缺 A）。确认是该错误才执行末行。仍应冲突；**回第 6.4 节按第二行核对并完成提交**。

### 6.6 比较提交与树
Bash、`base/`，只读列出两个提交、各自快照及文件差异；`^{tree}` 取根树，`--exit-code` 在有差异时返回非零：

```bash
git rev-parse order-ab order-ba 'order-ab^{tree}' 'order-ba^{tree}'
git diff --exit-code order-ab order-ba && echo '最终文件一致'
for d in base a b; do git -C "$root/$d" status -sb -uall; done
```

前两行不同、后两行相同，显示文件一致，三树干净。**本例**相同是因为两轮采用相同裁决，不是 Git 保证顺序无关。

## 7. 真实项目案例
[任务 #40](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/40) 的真实目标是 `lab/033-integration`，初始 `c26d53b`，来源是 `lab/033-a` 和 `lab/033-b`。第 6 节是本地模拟，不代表线上合了两遍。真实经过见[案例](../cases/integration-order.md)，正式教程分支不带实验业务文件。

真实 PR 复核流程（只读，网页布局待核）：浏览器登录 GitHub → [A #43](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/43) 或 [B #42](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/42) → `Conversation` 核对仓库、目标和来源 → `Commits` 打开最后提交记完整源 ID；从目标分支页打开最新提交记完整目标 ID。对照 `Files changed` 和 `Checks` 的受测版本，不能只看绿色标记。

首个 PR 合入后重新打开剩余 PR，重取两个 ID，重查冲突和差异。任一端变化或解决冲突产生新提交，旧结论不能沿用；由获授权者对新组合重跑第 6.4 节断言，记录受测提交及结果，合入后再核对目标实际提交。版本不明就停，不点合并。

## 8. 不同方案对比
先 A 能先交付可运行的判断函数；先 B 会暂时留下坏入口。要求每步可用时选 A 先行，仍得处理同一行冲突。手工完成后可在教程库根目录用 Bash 运行 `bash labs/integration-order.sh replay`，在新目录自动重放，不调用 GitHub 或智能体。

## 9. 常见问题与解决方法
第二轮显示 `Already up to date`（已包含）：对照第 6.5 节的起点，可能误从第一轮终点出发。树不同则看第 6.6 节差异，检查是否丢掉一侧规则或换行不同。保留证据后重建沙盒复查。

## 10. 异常恢复方法
中断时先停，按第 6.4 节核对分支与合并状态；若已有提交，不重复提交。不能确认时保留旧目录，在教程库根目录新开 Bash 从第 4 节重做，不重置源分支。

## 11. 实验验收清单
- [ ] 记录环境、起点、两个中间态、冲突双方和两次断言结果。
- [ ] 核对提交不同、树相同、三树干净；另列真实 PR 版本和未验证项。

## 12. AI 辅助操作提示词
可选[协作提示词](../prompts/integration-order.md)。让 AI 只读第 11 节脱敏记录，指出缺证项，不执行或合并；版本不明就停。人独立核对树和 PR 两端。

## 13. 独立练习
只看记录：如果两轮都保留 B 的整行，哪些检查可能通过，哪项能发现问题？

## 14. 参考答案
两树仍可能一致，摘要也能通过；第 6.4 节的借期断言会发现 14 天不是 21 天。

## 15. 实验总结
保留两条模拟历史。顺序决定中间态，裁决决定最终内容；树相同不能代替业务验收。

## 16. 下一节学习内容
保留顺序对照记录，进入 [LAB-034 · 中断后接管任务](034-handoff.md)，在新沙盒里判断应该从哪一步继续。
