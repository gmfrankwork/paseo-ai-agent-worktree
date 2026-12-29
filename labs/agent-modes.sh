#!/usr/bin/env bash
# 从教程库根目录运行。prepare 只建环境；replay 顺序模拟交错，不启动 Agent。
set -euo pipefail
if [[ $# != 1 || ( $1 != prepare && $1 != replay ) ]]; then
  echo 'Usage: bash labs/agent-modes.sh prepare|replay' >&2
  exit 2
fi
# 不允许外部 Git 环境把写操作指回调用方仓库。
for key in $(git rev-parse --local-env-vars); do unset "$key"; done
unset GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_TEMPLATE_DIR
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null
umask 077
root=$(mktemp -d /tmp/agent-modes.XXXXXXXX)
cd "$root"
root=$(pwd -P)
trap 'echo "实验现场保留在 $root" >&2' ERR
mkdir empty-template
git init -q --template="$root/empty-template" -b seed solo
git -C solo config user.name Lab
git -C solo config user.email lab@example.invalid
git -C solo config commit.gpgsign false
git -C solo config core.hooksPath "$root/empty-template"
printf '书屿\n' > solo/title.txt
git -C solo add -- title.txt
git -C solo commit -qm seed
# 只复制刚刚生成、没有工作树登记的虚构种子；不要复制真实项目的 .git。
cp -R solo shared
cp -R solo control
git -C solo switch -qc solo
git -C shared switch -qc shared
for x in a b c; do git -C control worktree add -qb "task/$x" "../$x" seed; done
for dir in solo shared control a b c; do
  test -z "$(git -C "$dir" remote)"
  test "$(git -C "$dir" rev-parse HEAD)" = "$(git -C solo rev-parse seed)"
done
printf '%s\n' "$root"
if [[ $1 == prepare ]]; then exit 0; fi
stage() {
  printf '%s\n' "$2" > "$1/$2.txt"
  git -C "$1" add -- "$2.txt"
}
commit_one() {
  test "$(git -C "$1" diff --cached --name-only)" = "$2.txt"
  git -C "$1" commit -qm "Add $2"
}
for word in books readers loans; do
  stage solo "$word"
  commit_one solo "$word"
done
stage shared books
stage shared readers
test "$(git -C shared diff --cached --name-only)" = $'books.txt\nreaders.txt'
git -C shared commit -qm 'Add readers'
git -C shared show -1 --name-only --oneline
printf '书屿·图书\n' > shared/title.txt
stage shared loans
commit_one shared loans
printf '书屿·借阅\n' > shared/title.txt
test "$(git -C shared status --porcelain)" = ' M title.txt'
git -C shared diff -- title.txt
stage a books
stage b readers
stage c loans
for x in a b c; do git -C "$x" rev-parse --path-format=absolute --git-path index; done
commit_one a books
commit_one b readers
commit_one c loans
git -C control switch -qc verify
for x in a b c; do git -C control merge -q --no-ff --no-edit "task/$x"; done
for dir in solo shared control; do
  tree=$(git -C "$dir" rev-parse 'HEAD^{tree}')
  printf '%s %s\n' "$dir" "$tree"
  test "$tree" = "$(git -C solo rev-parse 'HEAD^{tree}')"
done
printf 'PASS: 提交树相同；shared 刻意保留未暂存的标题。\n'
