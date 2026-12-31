# 终端｜先确认命令会在哪个目录运行

终端（Terminal）是输入文字命令并查看结果的窗口。用 macOS 自带的终端做一次定位练习：能说出自己在哪、里面有什么、怎样回去。全程不建目录，不改文件。

## 1. 打开窗口，读懂提示符

1. 按 `Command + 空格`，输入“终端”或 `Terminal`，按回车。也可以从“访达 → 应用程序 → 实用工具 → 终端”打开。
2. 看到以 `%` 或 `$` 结尾的提示符，表示可以输入命令。**不要复制提示符或示例输出**。每次输入一行，按回车，等提示符重新出现再继续。

在 Mac 终端，新窗口的任意目录，查询当前位置和内容：

```bash
pwd
ls -A
```

`pwd` 不带参数，显示当前文件夹的完整路径。`ls` 列出内容，`-A` 包括隐藏项但省略 `.` 和 `..`。只有命令成功且没有列出任何条目，才表示目录为空。路径、用户名和文件列表不要原样发到网上。

## 2. 走一次路径

在 Mac 终端，任意目录，回到自己的主目录：

```bash
cd ~
```

`cd` 改变当前窗口的工作目录，`~` 表示主目录。成功通常没有输出。在同一终端、预期为主目录的位置执行 `pwd` 复核。`/` 开头是绝对路径，`.` 指当前目录，`..` 指上一级。有空格时把整个路径用英文双引号括起来，例如 `"$HOME/My Projects"`，其中 `$HOME` 也表示主目录。

**尚未做 LAB-004？** 到此就能去[安装 Git](Git.md)了。下方只供已克隆练习库的人试走，不要为消除报错提前建目录。

在 Mac 终端，主目录，进入已有的外层容器：

```bash
cd ~/project/book-flow-lab
```

成功后，在同一终端的 `~/project/book-flow-lab/` 先用 `pwd` 和 `ls -A` 核对位置及 `main/` 是否存在。确认后才进入它：

```bash
cd main
```

在同一终端的 `~/project/book-flow-lab/main/` 用 `pwd` 复查，末尾应是 `/book-flow-lab/main`。试试在这里执行 `cd ..`，再用 `pwd` 验证已回到外层容器。两个目录不同，课程命令不能混用。

## 3. 需要 Bash 或遇到报错时

- macOS 常用的命令解释器（Shell，把输入交给电脑执行的程序）是 zsh。课程指定 Bash 时，在 Mac 终端的本课起始目录输入 `bash` 回车，再在原目录执行 `echo "$BASH_VERSION"`。看到版本号才继续。保持这个窗口，结束时在该 Bash 中输入 `exit` 返回；无需永久切换默认解释器。
- `No such file or directory`（路径不存在）：`cd` 失败后仍在原处。先用 `pwd`、`ls -A` 核对拼写和上一步是否完成，不接着执行写入命令。
- `command not found`（找不到命令）：检查多抄的提示符、大小写和[软件版本](README.md)。`Permission denied`（权限不足）时请管理员确认，不用 `sudo` 强行继续。
- 引号未闭合出现续行提示，或要停止自己启动的预览服务，按 `Control + C`。中断不等于撤销已完成的操作。翻页查看 Git 输出时可按 `q` 退出。

依据 Apple macOS [打开终端](https://support.apple.com/guide/terminal/open-or-quit-terminal-apd5265185d-f365-44cb-8b09-71a064a42125/mac)和[执行命令](https://support.apple.com/guide/terminal/execute-commands-and-run-tools-apdb66b5242-0d18-49fc-9c47-a2498b7c91d5/mac)（2026-12-31 核对）；不同系统版本的菜单、提示符可能不同，未逐版复测。

[返回 LAB-004 · 只克隆一次](../../labs/004-clone.md) · [返回课程目录](../../labs/README.md)
