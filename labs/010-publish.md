# LAB-010｜保护提交身份，创建并推送原子提交

[学习路线](../docs/field-guide/README.md) · 上一步：[LAB-009 · 用两份文件观察工作目录、Index 和 HEAD](009-index.md)

## 1. 实验基本信息

位置：~/project/book-flow-lab/docs-book/。使用自己的 `book-flow-lab`，不操作示范仓库。

## 2. 学习目标

保护提交身份，创建并推送原子提交。完成时请用界面字段或命令输出证明结果，而不只记录“已执行”。

## 3. 实验前置条件

仅两份文件已暂存；已登录 GitHub，有练习库写权限。

## 4. 实验开始前的状态

只允许两条已暂存的新增记录。

## 5. 相关概念与工作原理

Blob 保存文件内容，Tree 将名字与对象关联，Commit 指向根 Tree 并记下父提交、身份和说明。Push 才将缺少的对象与分支更新发给服务器。

## 6. 实验操作步骤

### 提交前核验身份

浏览器头像 → Settings → Emails，核对隐私开关及阻止泄露个人邮箱的推送设置。复制页面给出的 **noreply** 地址，不自行拼写。以下各块的执行目录均为 `~/project/book-flow-lab/docs-book/`。仅在本机查看，不公开含旧邮箱的输出。

```bash
git config --show-origin --get user.name
git config --show-origin --get user.email
git diff --cached
git status --short -uall
```

若缺少配置或显示私人地址，先记录原值与来源。下方两行替换为自己的公开署名和复制的完整地址，不能照抄占位符。`--local` 影响这一个仓库的所有普通关联树，不改全局，也不改历史。`--show-origin` 可见来源；若变量覆盖了配置，以实际身份检查为准。

```bash
git config --local user.name '你的公开署名'
git config --local user.email '替换为完整的GitHub隐私地址'
git var GIT_AUTHOR_IDENT
git var GIT_COMMITTER_IDENT
```

### 提交一个完整任务

作者和提交者均正确、差异已审核才继续。把 `#N` 换成刚创建的子编号；多个 `-m` 分隔标题和正文。

```bash
git commit -m 'docs: 记录书目字段与示例' -m 'Refs #N'
git status -sb
git log -1 --format='%h %s'
git cat-file -p 'HEAD^{tree}'
git rev-list --left-right --count develop...HEAD
```

记录短 ID。根树多了 docs 和 examples，Index 仍存在，只是与 HEAD 一致。计数应为 `0 1`。`Refs` 是交叉引用，不等于自动关闭。

### 先预演，再推送

```bash
git remote get-url origin
git push --dry-run -u origin docs/book
git branch -vv
```

仅在本机核对目标确实是自己的练习库。预演应提示新分支，不能保证正式推送通过所有服务端规则。审核后才执行：

```bash
git push -u origin docs/book
git rev-parse HEAD '@{upstream}'
git ls-remote --heads origin docs/book
git rev-list --left-right --count 'HEAD...@{upstream}'
```

`-u` 在成功后建立默认跟踪；核对三个完整 ID 相同且计数 `0 0`。不要把本地跟踪引用当实时服务器状态。

## 7. 真实项目案例

正式开发提交 [7f8ee35](https://github.com/gmfrankwork/paseo-ai-agent-worktree/commit/7f8ee35) 同时交付规范和模板，第一版未单独提交，无法从该提交还原第一版。

## 8. 不同方案对比

按逻辑任务拆分提交，而非每个文件提交一次。

## 9. 常见问题与解决方法

若身份不对或遇到邮箱保护拒绝，停止推送，先查历史里的提交身份，修改配置并不能修复旧提交。

## 10. 异常恢复方法

配置误改时在原作用域恢复记录值，原本不存在才移除新项；遇到远端分叉请维护者审核，不强推。

## 11. 实验验收清单

- [ ] 工作树干净，三处 ID 一致，网页切到 docs/book 能读到两个文件。
- [ ] 记录实际证据与偏差，分享前遮盖私人路径和账号信息。

## 12. AI 辅助操作提示词

> 你是只读实验助教。只核查我提供的脱敏记录，位置：~/project/book-flow-lab/docs-book/。目标：工作树干净，三处 ID 一致，网页切到 docs/book 能读到两个文件。 请按“已证实、缺少证据、下一步检查”回答；禁止执行、写入或发布，证据不足就停。

## 13. 独立练习

为什么另一棵树也读到了署名？

## 14. 参考答案

默认仓库级配置共享；不要把配置隔离当作工作树特性。

## 15. 实验总结

本地提交和服务器更新分两个阶段。

## 16. 下一节学习内容

[LAB-011 · 发起 PR、逐行审核并合并](011-review.md)
