# LAB-032｜上游接口缺失与边界验证

[全部 35 课](README.md) · 上一步：[LAB-031](031-resolve.md) · 下一步：[LAB-033](033-order.md)

## 1. 实验基本信息
LAB-032 · 上游接口缺失与边界验证｜进阶：区分语法和运行结果。终端准备 5 分钟、操作 15 分钟，不含安装。B 的借阅摘要通过语法检查，为什么还不能交付？本课不合并分支。

## 2. 学习目标
1. 证明 B 缺的是 A 提供的判断函数，而不是 Node.js 或摘要文件本身。
2. 在临时目录组合两个固定版本，核对借期与上限两侧的行为，说明测试能证明什么。

## 3. 实验前置条件
会查看工作树和提交（可补读 [LAB-005](005-add-worktree.md)）。用 macOS 或 Linux 的 Bash、Git 2.31+、Node.js 18+ 和 `mktemp`。须能读教程库、写临时目录；不需要网络、账号或 AI。

## 4. 实验开始前的状态
在教程库根目录打开 Bash，核对入口、版本和状态：

```bash
pwd; git rev-parse --show-toplevel; git status -sb -uall
bash --version; git --version; node --version; command -v mktemp
ls labs/integration-order.sh
```

确认两处路径指向同一根目录，记录当前分支和已有改动，不动它们。缺脚本、工具或版本不足就停，先补齐环境。本课只写新沙盒和新组合目录，不推送。

## 5. 相关概念与工作原理
依赖（Dependency）是运行时需要的其他代码。这里 `.cjs` 是 Node.js 的 CommonJS 模块；`require('./can-borrow.cjs')` 从调用文件所在目录加载函数，不会去相邻工作树找。语法检查只解析代码，不执行这次加载。

A 把借期从 14 天改到 21 天，提供 `n < limit`；B 把上限从 3 改到 5，调用 A 输出中文摘要。`n` 是当前已借数量，不是这次想借的数量。

## 6. 实验操作步骤
### 6.1 创建并锁定输入

同一 Bash、教程库根目录，运行[准备脚本](integration-order.sh)。`prepare` 新建无远端的练习仓库；把输出的临时根路径存入 `root`，引号保留路径中的空格。

```bash
root=$(bash labs/integration-order.sh prepare) && printf '%s\n' "$root"
```

只接受一个全新的绝对路径。以下各步保持同一 Bash 和教程库根目录，`git -C` 只让 Git 在指定目录操作。先只读核对：

```bash
git -C "$root/base" worktree list; git -C "$root/base" remote
for d in base a b; do git -C "$root/$d" status -sb -uall; done
a=$(git -C "$root/a" rev-parse HEAD) && b=$(git -C "$root/b" rev-parse HEAD)
git -C "$root/base" rev-parse seed "$a^" "$b^"
for id in "$a" "$b"; do git -C "$root/base" diff seed "$id" -- lab-demo; done
```

核对 `base/ → seed`、`a/ → task/a`、`b/ → task/b`，均干净，远端列表为空。`HEAD` 是当前提交，`^` 取父提交；三行完整 ID 必须相等。记录 A、B 的 ID，逐行审阅差异，应仅有第 5 节的改动；有陌生代码不要运行。

### 6.2 在 B 上分开做两次检查

Bash、教程库根目录，先列出 B 提交里的文件，再让 `--check` 只查语法：

```bash
git -C "$root/b" ls-tree -r --name-only "$b" -- lab-demo
node --check "$root/b/lab-demo/summary.cjs" && echo '语法通过'
```

应只有 `policy.cjs` 和 `summary.cjs`，且打印「语法通过」。再在同一 Bash、教程库根目录用 `-e` 执行一段代码，路径由第一个参数传入：

```bash
node -e 'console.log(require(process.argv[1])(3))' "$root/b/lab-demo/summary.cjs"
```

这一步应非零退出。必须同时看到 `MODULE_NOT_FOUND`（模块未找到）、`Cannot find module './can-borrow.cjs'`，且调用栈指向 B 的 `summary.cjs`。其他失败不算复现。不要向 B 补文件。

### 6.3 在新目录拼出候选版本

Bash、教程库根目录，先单独创建空目录。`mktemp -d` 生成独有目录，失败就停，不要手填旧路径。

```bash
mix=$(mktemp -d "$root/mix.XXXXXXXX") && printf '%s\n' "$mix"
```

确认是本次 `root` 下的新目录后，在同一 Bash、教程库根目录执行一次。`git show 提交:路径` 导出固定内容；两个版本的策略都不完整，按共同要求单独写一行，以换行符 LF 结束。

```bash
(
  set -C
  git -C "$root/base" show "$a:lab-demo/can-borrow.cjs" > "$mix/can-borrow.cjs" &&
  git -C "$root/base" show "$b:lab-demo/summary.cjs" > "$mix/summary.cjs" &&
  printf '%s\n' 'module.exports = { days: 21, limit: 5 };' > "$mix/policy.cjs"
) && echo '组合完成'
```

括号把选项限制在子进程内；`&&` 要求前一项成功，`-C` 防止覆盖已有普通文件。只在三项都成功时继续。

### 6.4 同时断言规则和输出

Bash、教程库根目录，`node -` 从下方文本读取程序，`assert` 在实际值不等于预期时抛错。最后只读复查三棵树。

```bash
node - "$mix" <<'JS'
const assert = require('node:assert/strict');
const dir = process.argv[2];
assert.deepEqual(require(dir + '/policy.cjs'), { days: 21, limit: 5 });
const summary = require(dir + '/summary.cjs');
for (const [n, expected] of [[2,'可借'], [3,'可借'], [4,'可借'], [5,'已满']]) {
  assert.equal(summary(n), expected);
  console.log(n, expected);
}
JS
for d in base a b; do git -C "$root/$d" status -sb -uall; done
```

应无断言错误，依次看到 2、3、4 可借，5 已满，三树状态同第 6.1 节。3 能识别旧上限，4 和 5 夹住新边界。摘要不读取借期，所以必须另查 21 天。

## 7. 真实项目案例
[任务 #38](https://github.com/gmfrankwork/paseo-ai-agent-worktree/issues/38)｜从共同起点 `c26d53b` 核对 [A #43](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/43) 的 `f9a4ede` 与 [B #42](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/42) 的 `735fd4e`。用这两个版本的文件在隔离目录实测：B 语法通过、加载缺 A；组合后第 6.4 节通过。此为临时验证，不是目标分支已合入的证据。分工见[项目案例](../cases/integration-order.md)。

## 8. 不同方案对比
只查语法快，但不加载依赖；临时组合能提前验证接口，又不污染 B。真正合并后还要在实际提交上重测，因为人工编写的候选策略可能和合并结果不同。

## 9. 常见问题与解决方法
| 现象 | 只读诊断 | 恢复与复查 |
|---|---|---|
| B 居然能运行 | 对照第 6.2 节路径和第 6.1 节状态，检查是否错用组合目录 | 保留现场，新沙盒重做两次检查 |
| 3 就已满 | 查看断言的实际 `limit`，可能用了 A 的旧上限 | 回看两份差异，另建组合目录重做第 6.3～6.4 节 |

## 10. 异常恢复方法
中断后停止写入，保留错误和目录。变量丢失或输入变动时从第 4 节重新开始；不要重用半成品。原树有意外改动就交负责人确认，不清理或重置。

## 11. 实验验收清单
- [ ] 记录版本、两个提交 ID、语法成功和缺失模块的脱敏报错。
- [ ] 记录借期、上限、四组预期与实际值，以及三树前后状态；未测项单列。

## 12. AI 辅助操作提示词
可选[协作提示词](../prompts/integration-order.md)。仅请 AI 对照第 11 节解释脱敏输出，不执行命令；缺少依赖名就停。人独立核对调用栈和断言。

## 13. 独立练习
只看测试记录：若只保留 2 和 5，能排除旧上限吗？写出一个反例和一项补测，不改文件。

## 14. 参考答案
上限为 3 时，2 仍可借、5 仍已满。补测 3：旧规则已满，新规则可借。仍须单独核对借期。

## 15. 实验总结
语法、依赖加载和业务边界回答三个不同问题。留下组合目录与测试记录，源分支保持原样。

## 16. 下一节学习内容
带着边界预期进入 [LAB-033：两种集成顺序与复测](033-order.md)，重新准备沙盒，不沿用组合目录。
