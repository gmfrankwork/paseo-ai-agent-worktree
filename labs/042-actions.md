# LAB-042｜读懂 GitHub Actions 的触发条件与最小权限

[全部 50 课](README.md) · 上一步：[LAB-041](041-local-checks.md)

## 1. 实验基本信息

进阶 · Bash 与纸面推演，准备 5 分钟、操作 15 分钟。不推送、不创建工作流，也能判断一次提交是否符合检查条件、检查程序能拿到什么权限。

## 2. 学习目标

1. 对四个事件逐项预测是否匹配分支过滤条件。
2. 沿着配置找到实际执行的命令，辨认多余写权限，在本机复跑检查。

## 3. 实验前置条件

按 [LAB-041](041-local-checks.md) 第 4、6.1 节准备完整课程的新克隆。macOS 或 Linux、Git 2.31+、Bash、Python 3.9+、Node.js 18+。网页仅供有读取权限者选看，不需要令牌。

## 4. 实验开始前的状态

Bash、临时 `course/` 根目录，查提交与工作流目录：

```bash
pwd
git status -sb -uall
git rev-parse HEAD
git ls-files .github/workflows/
```

只在新根、状态只有分支行且存在 `course-checks.yml` 时继续。记下分支和提交。不要在原项目新建同名文件来补缺。

## 5. 相关概念与工作原理

持续集成（Continuous Integration，CI）让新变更在统一环境接受检查。GitHub Actions 用工作流（Workflow）描述事件、作业（Job）和步骤（Step）。执行作业的机器叫运行器（Runner）。

`GITHUB_TOKEN` 是 GitHub 给作业的临时凭据。最小权限是只给所需能力；读取代码不需要改仓库或部署站点。只读令牌也不能让任意代码变得可信。

## 6. 实验操作步骤

### 6.1 从入口读到命令

Bash、新克隆根，只读查看该提交保存的配置与检查程序，长输出按空格翻页、`q` 退出：

```bash
git show HEAD:.github/workflows/course-checks.yml
git show HEAD:scripts/check_course.py
```

按缩进读 YAML（用层级表示配置的文本），逐行抄下四类证据：

1. `on` 下分别找 `push` 和 `pull_request`，核对各自 `branches` 是否限 `main`、`develop`。前者看推到哪里，后者看 PR **要合入哪里**。
2. 读顶层及每个作业的 `permissions`。找 `contents: read`（读取仓库内容），确认没有作业另开写权限；缺少声明不能直接推出只读。
3. 看 `jobs` 下的 `runs-on` 和 `steps`。在 `ecbffb8`，`ubuntu-latest` 提供工具，没有单独安装步骤。`uses` 引用固定提交的 `actions/checkout` 检出代码，`persist-credentials: false` 不保留检出凭据；`run` 交给终端执行。
4. 对照检查脚本，确认不用发布凭据、没有部署步骤。陌生动作或看不懂的脚本先交维护者核实，不在本机执行未知代码。

### 6.2 用四张事件卡检验理解

先遮住右列，只按第 6.1 节抄下的分支规则判断。假设是普通分支推送或刚打开的 PR，没有其他过滤条件。

| 输入事件 | 是否匹配及原因 |
|---|---|
| 推送到 `feature/demo-links` | 否，推送目的地不在列表 |
| 推送到 `develop` | 是，命中推送规则 |
| `feature/demo-links` 向 `develop` 开 PR | 是，目标分支命中 |
| `develop` 向 `test/integration` 开 PR | 否，来源分支命中没有用 |

同样的分支过滤也覆盖 `main`。匹配只表示符合这项条件，不能排除审批、策略、冲突或服务状态等影响。不要实际创建这些事件。

### 6.3 只复跑课程检查

Bash、新克隆根，确认代码可信且与配置匹配后，本地执行一次：

```bash
python3 scripts/check_course.py
printf 'local=%s\n' "$?"
```

预期 `local=0`。复查第 4 节状态无变化。它不模拟 GitHub 的事件、权限或运行器；若失败，保留首条具体错误，转下一课定位。

可选：浏览器 → 有权读取的课程仓库 → `Actions` → `Course checks` → 已有运行 → `course-checks` → 展开检查步骤。核对事件、分支和版本，切勿点 `Run workflow` 或 `Re-run jobs`。网页入口未实测，版本或权限不同可直接关页，保留本地证据。

## 7. 真实项目案例

[结业案例](../cases/graduation.md)中 C #57 的 [PR #64](https://github.com/gmfrankwork/paseo-ai-agent-worktree/pull/64) 来自 `ci/course-checks`。这条分支不匹配推送过滤，但[运行 52454385897](https://github.com/gmfrankwork/paseo-ai-agent-worktree/actions/runs/52454385897) 的事件是 `pull_request`，来源 `ecbffb8`，结论 `success`。日志显示 **35 课、0 项错误**，不代表 50 课已通过，更不是部署。

## 8. 不同方案对比

本地复跑能快速修正文档错误；托管检查能为多人提供同一运行记录，但要受仓库策略约束。不要为跑检查改用高权限事件执行陌生 PR 代码。

## 9. 常见问题与解决方法

PR 有更新却没看到运行：先查目标分支、事件类型、工作流所在版本与页面提示。无访问权记为“不可见”，不改设置、不索取密钥。看到 `contents: write` 则记录层级，交维护者解释必要性。

## 10. 异常恢复方法

本课没有远端写入步骤。配置不符就停止执行，保留提交和差异，换已核实的课程克隆复查。若误入启用或审批确认页，退出不确认；已误操作则通知负责人核查，勿反复尝试。

## 11. 实验验收清单

- [ ] 四张事件卡都有理由，能指出作业权限和检查命令的出处。
- [ ] 记录本地状态码、版本及未验证的远端环节，没有触发或批准任何作业。

## 12. AI 辅助操作提示词

手工预测后用[结业提示词](../prompts/graduation.md)或下段，人再按原文件缩进核查：

```text
你是 LAB-042 只读审查员。只看我贴的 course/ 分支、提交、工作流及四张事件卡。
列出事件、匹配理由、权限层级、实际命令和未知项。配置缺段就停，不猜运行结果。
不调用工具、不访问仓库、不执行、不写入、不索要令牌。
```

## 13. 独立练习

纸面审查：一个改动把检查作业权限改成 `contents: write`，理由是“需要读出课程”。是否接受？还要核对哪里？

## 14. 参考答案

不接受该理由。读取只需 `read`。按第 6.1 节查顶层和作业级权限、动作及脚本的用途；若另有写入需求，独立评审，不混入普通 PR 检查。

## 15. 实验总结

分支过滤决定哪些事件匹配，权限限制令牌能做什么，运行日志才说明发生了什么。保留三类证据，缺哪类就标明。

## 16. 下一节学习内容

进入 [LAB-043](043-checks.md)，从失败步骤找到首个可修复原因，更新后重新核验。
