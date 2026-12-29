#!/usr/bin/env bash
# 在教程仓库根运行；每次都创建新目录，无远端，不调用 Paseo 或 GitHub。
set -euo pipefail
if [[ $# != 1 || ( $1 != prepare && $1 != replay ) ]]; then
  echo 'Usage: bash labs/integration-order.sh prepare|replay' >&2
  exit 2
fi
for key in $(git rev-parse --local-env-vars); do unset "$key"; done
unset GIT_CONFIG_GLOBAL GIT_CONFIG_SYSTEM GIT_TEMPLATE_DIR NODE_OPTIONS NODE_PATH
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null
umask 077
root=$(mktemp -d /tmp/integration-order.XXXXXXXX)
cd "$root"
root=$(pwd -P)
trap 'echo "保留现场：$root" >&2' ERR
mkdir empty-template
git init -q --template="$root/empty-template" -b seed base
git -C base config user.name Lab
git -C base config user.email lab@example.invalid
git -C base config commit.gpgsign false
git -C base config core.hooksPath "$root/empty-template"
git -C base config rerere.enabled false
mkdir base/lab-demo
policy() {
  printf 'module.exports = { days: %s, limit: %s };\n' "$2" "$3" > "$1/lab-demo/policy.cjs"
}
policy base 14 3
git -C base add -- lab-demo/policy.cjs
git -C base commit -qm seed
for x in a b; do git -C base worktree add -qb "task/$x" "../$x" seed; done
policy a 21 3
printf '%s\n' "const { limit } = require('./policy.cjs');" 'module.exports = n => n < limit;' > a/lab-demo/can-borrow.cjs
policy b 14 5
printf '%s\n' "const canBorrow = require('./can-borrow.cjs');" "module.exports = n => canBorrow(n) ? '可借' : '已满';" > b/lab-demo/summary.cjs
for x in a b; do
  git -C "$x" add -- lab-demo
  git -C "$x" commit -qm "task $x"
done
printf '%s\n' "$root"
if [[ $1 == prepare ]]; then exit 0; fi
# 避免用户的 CDPATH 把相对目录解析到其他仓库。
cd "$root/base"
test "$(git rev-parse --show-toplevel)" = "$root/base"
conflict() {
  local result=0
  git merge --no-ff --no-edit "task/$1" || result=$?
  test "$result" = 1
  test "$(git diff --name-only --diff-filter=U)" = lab-demo/policy.cjs
  for stage in 1 2 3; do git show ":$stage:lab-demo/policy.cjs"; done
}
for order in ab ba; do
  first=${order:0:1}
  second=${order:1:1}
  git switch -qc "order-$order" seed
  git merge -q --no-ff --no-edit "task/$first"
  if [[ $first == a ]]; then
    node -e "const f=require('./lab-demo/can-borrow.cjs');require('node:assert/strict').deepEqual([f(2),f(3)],[true,false])"
    echo 'A 先到：接口可用，仍是 3 本上限'
  else
    node --check lab-demo/summary.cjs
    node -e "require('node:assert/strict').throws(()=>require('./lab-demo/summary.cjs'),e=>e.code==='MODULE_NOT_FOUND' && e.message.includes(\"Cannot find module './can-borrow.cjs'\"))"
    echo 'B 先到：语法通过，缺少 can-borrow.cjs（预期）'
  fi
  before=$(git rev-parse HEAD)
  conflict "$second"
  git merge --abort
  test "$(git rev-parse HEAD)" = "$before"
  test -z "$(git status --porcelain)"
  conflict "$second"
  policy . 21 5
  git add -- lab-demo/policy.cjs
  test -z "$(git ls-files -u)"
  git diff --cached --check
  node <<'JS'
const assert = require('node:assert/strict');
assert.deepEqual(require('./lab-demo/policy.cjs'), {days:21,limit:5});
const summary = require('./lab-demo/summary.cjs');
assert.deepEqual([2,3,4,5].map(summary), ['可借','可借','可借','已满']);
JS
  git commit -qm "resolve $order: preserve both requirements"
  test -z "$(git status --porcelain)"
  git log -1 --format='%h %T %s'
done
git diff --exit-code order-ab order-ba
printf 'PASS: 两个顺序的中间状态不同，解决后文件树一致。\n'
