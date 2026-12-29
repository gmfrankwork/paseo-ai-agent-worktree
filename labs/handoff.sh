#!/usr/bin/env bash
# LAB-034/035：每次使用全新目录。本地裸库模拟远端，不调用 GitHub 或 Paseo。
set -euo pipefail
if [[ $# != 1 || ( $1 != prepare && $1 != replay ) ]]; then
  echo 'Usage: bash labs/handoff.sh prepare|replay' >&2
  exit 2
fi
for key in $(git rev-parse --local-env-vars); do unset "$key"; done
unset CDPATH GIT_CONFIG_SYSTEM GIT_CONFIG_GLOBAL GIT_TEMPLATE_DIR
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_ALLOW_PROTOCOL=file
umask 077
root=$(mktemp -d /tmp/handoff-lab.XXXXXXXX)
cd "$root"
root=$(pwd -P)
trap 'echo "请保留现场：$root" >&2' ERR
mkdir empty-template
git init -q --bare --template="$root/empty-template" -b main remote.git
git init -q --template="$root/empty-template" -b main seed
git -C seed config user.name Lab
git -C seed config user.email lab@example.invalid
git -C seed config commit.gpgsign false
git -C seed config core.hooksPath "$root/empty-template"
printf 'v1\n' > seed/note.txt
git -C seed add -- note.txt
git -C seed commit -qm seed
git -C seed remote add origin "$root/remote.git"
git -C seed push -qu origin main
for name in external dirty staged local pushed; do
  git -C seed worktree add -qb "test/$name" "../$name" main
  if [[ $name != external && $name != pushed ]]; then printf 'v2\n' > "$name/note.txt"; fi
done
git -C staged add -- note.txt
# 两条分支指向同一提交，只有一条同名远端引用。
git -C local add -- note.txt
git -C local commit -qm 'note v2'
git -C pushed merge --ff-only --quiet test/local
git -C pushed push -qu origin test/pushed
printf '%s\n' "$root"
if [[ $1 == prepare ]]; then exit 0; fi
for name in dirty staged local pushed; do
  git -C "$name" status -sb
  git -C "$name" ls-remote --heads origin "refs/heads/test/$name"
done
test "$(git -C dirty status --porcelain)" = ' M note.txt'
test "$(git -C staged status --porcelain)" = 'M  note.txt'
local_ref=$(git -C local ls-remote --heads origin refs/heads/test/local)
test -z "$local_ref"
tip=$(git -C pushed rev-parse HEAD)
test "$tip" = "$(git -C local rev-parse HEAD)"
test "$(git -C pushed remote get-url --push origin)" = "$root/remote.git"
published=$(git -C pushed ls-remote --exit-code --heads origin refs/heads/test/pushed)
test "$published" = "$tip"$'\trefs/heads/test/pushed'
test "$(git -C pushed rev-parse --show-toplevel)" = "$root/pushed"
pushed_status=$(git -C pushed status --porcelain --ignored -uall)
test -z "$pushed_status"
git -C seed push -q origin --delete test/pushed
remaining_ref=$(git -C seed ls-remote --heads origin refs/heads/test/pushed)
test -z "$remaining_ref"
test "$(git -C pushed rev-parse HEAD)" = "$tip"
git -C seed worktree remove "$root/pushed"
test ! -e "$root/pushed"
test "$(git -C seed rev-parse refs/heads/test/pushed)" = "$tip"
git -C seed worktree add -q "$root/recovered" test/pushed
test "$(git -C recovered rev-parse HEAD)" = "$tip"
recovered_status=$(git -C recovered status --porcelain -uall)
test -z "$recovered_status"
cmp "$root/local/note.txt" "$root/recovered/note.txt"
echo 'PASS: 同名远端分支已删除，本地分支仍在，新工作树恢复了已提交的 v2。'
