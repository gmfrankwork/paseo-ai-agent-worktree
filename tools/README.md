# 结业工具｜看现场、排任务、验版本

所有命令都从**含第 50 课的教程仓库根目录**开始。用 `pwd`、`git rev-parse --show-toplevel` 确认两个绝对路径相同。Python 3.9+，无需安装 Python 包。除标为联网的命令外，不需要账号。先审阅脚本，再运行。

## 一、看任务：不需要 Projects 权限

```bash
python3 tools/board.py --file tools/board-example.json
```

读的是 #54 在开发期间的七条公开子任务快照，保留仓库、编号、标题、状态、关闭原因与依赖摘要，不含账号凭据。找出 #61，它在等三项；明确完成 0/7。再看里程碑，父单也在其中，所以当时统计 8 条。谁该先做？仅凭开放状态答不出来。

可选联网：需要 GitHub CLI 已登录并有读取目标仓库的权限。在同一目录执行下列 GET 查询，会分页读取公开仓库的一级子任务，不会给 Project 授权或改 Issue：

```bash
python3 tools/board.py --repo gmfrankwork/paseo-ai-agent-worktree --parent 54
```

实时结果会变。只把 `closed` 且 `state_reason=completed` 计入明确完成；其他关闭原因单列。缺少依赖摘要是待核实，不是无依赖。仓库名和编号一起标识任务。只支持 github.com；前后页不是事务快照，遇到重复、空列表、权限错误先停，不能拿失败当没有任务。

## 二、排任务：谁可以进入下一轮？

```bash
python3 tools/dispatch.py tools/plan.json --slots 2
python3 -B tools/test_dispatch.py
```

第一个命令只读本地练习计划；第二个命令运行反例与回归测试，`-B` 避免生成 Python 缓存。预期 A、B、C 都能开始，A、B 入选，G 等待 A、B、C。练习计划只抽取四个角色，不代表上面七条任务的真实状态。

| 字段 | 怎么填 |
|---|---|
| `id`、`owner` | 唯一任务名、负责角色；角色名不是工具账号，不能代替检查当前写入者。 |
| `files` | 仓库相对文件名数组，不写通配符；只读验收可用空数组。不要用目录代替文件。 |
| `depends` | 上游任务名数组；不认识的任务、循环或抢同一文件都会拒绝。 |
| `priority` | 数字 1 比 2 优先，同级按字符串 id 排。 |
| `status` | `todo` 待办，`running` 执行中，`review` 待验收，`done` 已验收。只有 `done` 释放依赖。 |

`selected` 是 `ready` 中扣掉已运行任务后能放入剩余槽位的部分。审核不占开发槽。`waiting_for` 列出缺什么。试把输入复制到新的临时目录，在副本里把 B 改为 `review`；再给 A 加上对 G 的依赖。先看到 G 继续等待，再看到循环报错。不要修改公共示例来冒充进展。

这不是执行服务。它不核验提交、不锁定工作树、不解析磁盘上的别名或权限，也不启动 Agent。由总控对照真实 PR 和授权，核实角色可用后再派工。见 [LAB-047](../labs/047-dispatch.md)。

## 三、验版本：只给浏览器看应用

需要 Git 2.31+、Bash、tar 和本机可写的 `/tmp`。仅接受可信提交中的普通 100644 文件。执行：

```bash
bash tools/preview.sh HEAD
```

抄下完整提交号。核对新路径后，按输出进入那一次的 `site/`，**在 site/ 中**运行 `python3 -m http.server 8765 --bind 127.0.0.1`，浏览器访问 `http://127.0.0.1:8765/`。端口已占用就换空闲端口并同步改 URL，不要停掉不认识的服务。用新浏览器上下文做键盘测试，Ctrl+C 停服务。导出目录保留；本地回退不等于生产回滚。下一次先在原仓库根重新执行脚本。

[从固定提交预览](../labs/044-preview.md) · [课程静态检查](../scripts/README.md) · [完整案例](../cases/graduation.md)
