# LAB-031｜三方合并、退出和保留双方约束

[全部 50 课](README.md) · 上一步：[LAB-030](030-same-line.md)

## 1. 实验基本信息

LAB-031 · 三方合并、退出和保留双方约束｜进阶：判断冲突并验证业务。Bash 终端，准备 5 分钟，操作 20 分钟，不含安装。只在新沙盒 `b/` 合入 `task/a`，不操作真实分支或推送。

## 2. 学习目标

1. 读出冲突的三个版本，退出合并并证明回到原点，再复现冲突。
2. 手工保留两条规则，断言通过后在沙盒提交，核对两个父提交。

## 3. 实验前置条件

会按 [LAB-030](030-same-line.md) 读差异，无需保留其目录。需 Bash、Git 2.31+、Node.js 18+、可写临时目录和含[实验脚本](integration-order.sh)的教程库。无需联网或账号。使用普通交互式 Bash，不启用遇错退出；本课两次合并都预期返回非零。

## 4. 实验开始前的状态

在教程库根目录的 Bash 执行 `pwd -P` 和 `git rev-parse --show-toplevel`，路径须一致且为教程库。用 `git status --short --branch -uall` 记录分支和状态（含全部未跟踪文件）。分别用 `bash --version`、`git --version`、`node --version` 核对版本。脚本缺失、工具不符或有不明改动就停。只允许脚本新建样本及本人在新样本 `b/` 独占操作。

## 5. 相关概念与工作原理

三方合并（Three-way Merge）比较基线、当前方和传入方。两方替换了同一行，Git 无法自动决定该用哪行。暂存区（Index，准备提交的内容）会为冲突路径暂存三个阶段（Stage）的版本；工作树里则能看到带冲突标记的文本。暂存修复后，三个版本会变为一个待提交版本。

## 6. 实验操作步骤

### 6.1 步骤 1：新建并锁定操作位置

在教程库根目录的 Bash 执行 `root=$(bash labs/integration-order.sh prepare) && printf '%s\n' "$root"`。`prepare` 新建无远端沙盒并提交双方改动；`$()` 保存输出路径。

只接受一个全新的临时根绝对路径；为空或指向教程库就停。在同一 Bash、教程库根目录执行 `cd "$root/b"` 进入其子目录，引号保护含空格路径。失败即停。以下均在同一 Bash 的新沙盒 `b/` 根目录执行。先只读核对位置和起点：

```bash
pwd -P; git rev-parse --show-toplevel; git worktree list
git remote; git status --short --branch -uall
git rev-parse HEAD task/a seed HEAD^ task/a^
git diff --name-status seed HEAD; git diff --name-status seed task/a
```

两条路径必须都是新根下的 `b/`；清单中 `base/`、`a/`、`b/` 对应 `seed`、`task/a`、`task/b`。远端为空，状态只有 `## task/b`。依次记前两个提交为 B、A（应不同），后三个相同，表示双方第一父提交 `^` 都是 `seed`。两份差异应各修改（`M`）`lab-demo/policy.cjs`，B 新增（`A`）`summary.cjs`，A 新增 `can-borrow.cjs`，均在 `lab-demo/`。任一不符就停。

### 6.2 步骤 2：触发并读取冲突

Bash，沙盒 `b/`，执行 `git merge --no-commit task/a` 把 A 合到当前 B；`--no-commit` 让意外自动合并也先停在提交前。预期 `CONFLICT (content)`（内容冲突）且合并暂停。其他错误或未冲突都停。仍在 `b/`，只读检查：

```bash
git status --short --branch -uall; git rev-parse HEAD MERGE_HEAD
git ls-files -u; cat lab-demo/policy.cjs
git show :1:lab-demo/policy.cjs
git show :2:lab-demo/policy.cjs
git show :3:lab-demo/policy.cjs
```

分支仍为 `task/b`；`HEAD` 是 B，`MERGE_HEAD` 记录待合入的 A。只有规则文件为 `UU`（双方修改未解决），`can-borrow.cjs` 已自动暂存为新增。`-u` 应仅列规则文件的三条未合并记录。`cat` 显示 `<<<<<<<`、`=======`、`>>>>>>>` 标记；`show` 按阶段读原版：

| 阶段 | 本次来源 | `days` / `limit` |
|---|---|---|
| `:1` | 共同基线 `seed` | 14 / 3 |
| `:2` | 当前方（ours），B | 14 / 5 |
| `:3` | 传入方（theirs），A | 21 / 3 |

### 6.3 步骤 3：先退出，再重试

> [!CAUTION]
> 退出会丢弃本轮冲突处理。仅当 6.1 起点干净、6.2 完全匹配、双方原件都有提交且尚未手改时继续。有额外编辑就停，先另存并验证可读，转第 10 章。

Bash，沙盒 `b/`，执行 `git merge --abort` 取消这次未完成的合并。成功后重做 6.1 最后一组查询，再看 `git status` 的完整状态。应回到原 B、无合并进行中、无文件变更，A 仍在原位。然后**重做一次 6.2**，必须再次看到相同的三个版本与两条文件状态。这次不要退出。

### 6.4 步骤 4：手工写出双方都需要的规则

> [!CAUTION]
> `>` 会覆盖文件。仅在刚复核的 `b/` 原始冲突现场、三版可读且没有其他编辑时操作；否则停。原始现场可按 6.3 退出重试重建，不会恢复额外手改。

对照 `:1`，A 只延长借期，B 只提高上限。先自己写出目标行，再核对。Bash，沙盒 `b/`，执行 `printf '%s\n' 'module.exports = { days: 21, limit: 5 };' > lab-demo/policy.cjs` 替换整段冲突文本，`\n` 写入一个换行符（LF）。

Bash，沙盒 `b/`，先做断言（Assertion，实际值不符就报错），检查完整文件和借阅结果：

```bash
node <<'NODE'
const assert = require('node:assert/strict');
assert.equal(require('node:fs').readFileSync('lab-demo/policy.cjs', 'utf8'),
  'module.exports = { days: 21, limit: 5 };\n');
const summary = require('./lab-demo/summary.cjs');
assert.deepEqual([2, 3, 4, 5].map(n => summary(n)), ['可借', '可借', '可借', '已满']);
console.log('规则与四个样例通过');
NODE
```

`NODE` 之间是交给 Node.js 的代码。只有成功打印通过消息才继续；报错就停。只测 2 和 5 区分不了上限 3 与 5；只测借阅状态又发现不了借期回退。

### 6.5 步骤 5：暂存、复核、提交

Bash，沙盒 `b/`，执行 `git add -- lab-demo/policy.cjs`，只标记规则文件已解决。成功后在原处只读复核：

```bash
git ls-files -u; git status --short --branch -uall
git diff --cached; git diff --cached --check
git rev-parse HEAD MERGE_HEAD
```

未合并清单和空白检查须成功无输出。相对 B，暂存差异（`--cached`）只能新增 A 的判断模块并把借期从 14 改到 21，上限仍为 5。无未暂存或未跟踪项，父提交仍为 B、A。

确认后在沙盒 `b/` 的 Bash 执行 `git commit -m '合并借阅规则：借期 21 天，上限 5 本'` 保存本地合并。成功后在原处用 `git rev-list --parents -n 1 HEAD` 查看最新提交与父提交，应为新提交、原 B、原 A，顺序固定；`git status --short --branch -uall` 只剩 `## task/b`。重跑 6.4 的 Node 断言，不重写文件。另开 Bash 在教程库根目录复查第 4 章状态未变。

## 7. 真实项目案例

[任务 #41](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/41) 对应实验从 `c26d53b` 出发，目标是 `lab/033-integration`。真实合并提交 `899225c` 的第一父提交是 `lab/033-b` 的 `735fd4e`，第二父提交是已合入 `lab/033-a` 的 `8947fb8`，结果为 21 天、5 本。角色与验证见[集成案例](../cases/integration-order.md)。本课直接合入 A 是简化模拟；正式教程不收实验业务文件。

## 8. 不同方案对比

整行选 B 会丢掉 21 天，整行选 A 会丢掉 5 本。逐字段对照基线再组合能保留双方意图；需求本身矛盾时应停下请负责人裁决。

## 9. 常见问题与解决方法

写完仍为 `UU`？按 6.2 看未合并记录，编辑不会自动更新暂存区。断言通过后按 6.5 暂存并复查。若 `MERGE_HEAD` 不存在，可能已经退出或提交；查 6.5 的父提交和状态，不要补做普通提交。

## 10. 异常恢复方法

停在最后一个可核实状态。仅原始冲突可按 6.3 退出；已有手改、提交失败或目录不明时保留现场，请人核对，不强制重置。需重新练习就从教程库另开 Bash，按第 4 章和 6.1 另建样本，重新记 A、B。

## 11. 实验验收清单

- [ ] 两次冲突三版一致，中间退出回到干净的原 B。
- [ ] 完整行与四例通过，合并父序 B、A，沙盒干净，教程库未变，未推送。
- [ ] 记录版本、预期、实际、脱敏证据、结论与未测项；未做不勾选。

## 12. AI 辅助操作提示词

手工操作后可参考[协作提示词](../prompts/integration-order.md)，由本人对照 6.2～6.5 复核：

```text
你是 LAB-031 只读审核员。只看我贴出的沙盒 b/（task/b 合入 task/a）脱敏记录，不执行命令、写入或委派。
检查三版来源、退出重试、21 天与 5 本、2/3/4 可借和 5 已满、父序 B/A。逐项列预期、实际、证据与未测项。
缺证或矛盾立即停，交我验收。
```

## 13. 独立练习

只在纸上判断：有人整行选 B，四个借阅样例都通过。可以提交吗？指出能拦住它的检查。

## 14. 参考答案

不能。B 的借期还是 14 天，6.4 的完整行断言会失败。借阅判断只读上限，四例全过也无法证明借期正确。

## 15. 实验总结

退出验证了能否回到原点，暂存表示已选择解决方案，断言才检验业务要求。保留本地合并和脱敏证据。

## 16. 下一节学习内容

通过后另建沙盒进入 [LAB-032：依赖](032-dependency.md)，检查没有文本冲突时程序是否一定能运行。
