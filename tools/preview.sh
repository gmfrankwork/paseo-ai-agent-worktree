#!/usr/bin/env bash
# 仅从本地 Git 对象导出书屿静态文件；不访问网络，不启动服务。
set -euo pipefail
if [[ $# != 1 || -z $1 || $1 == -* ]]; then
  echo 'Usage: bash tools/preview.sh HEAD|<commit>|<tag>' >&2
  exit 2
fi
if [[ -n $(git rev-parse --show-prefix) || ! -d apps/library-demo ]]; then
  echo '请在课程仓库根目录运行。' >&2
  exit 2
fi
sha=$(git rev-parse --verify --end-of-options "$1^{commit}")
subtree=$(git rev-parse --verify "$sha:apps/library-demo")
# 仅导出普通文件，不让站点通过符号链接指向预览目录之外。
modes=$(git ls-tree -r "$subtree" | cut -d ' ' -f1 | sort -u)
if [[ $modes != 100644 ]]; then
  echo '只接受含 100644 普通文件的已知教学版本。' >&2
  exit 1
fi
umask 077
root=$(mktemp -d /tmp/paseo-preview.XXXXXXXX)
mkdir "$root/site"
git archive --format=tar "$subtree" | tar -xf - -C "$root/site"
for f in index books readers loans; do test -f "$root/site/$f.html"; done
printf 'commit: %s\nsite: %s/site\n' "$sha" "$root"
printf 'cd "%s/site"\npython3 -m http.server 8765 --bind 127.0.0.1\n' "$root"
