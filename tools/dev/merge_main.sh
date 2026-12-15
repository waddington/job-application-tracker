#!/bin/bash
# Merge origin/main into this branch. Conflicts are left for you to resolve.
source "$(dirname "$0")/env.sh"
need_root
git fetch -q
out="$(git merge --no-edit origin/main 2>&1)"
status=$?
echo "$out" | tail -1
conflicts="$(git diff --name-only --diff-filter=U)"
if [ -z "$conflicts" ]; then
  [ $status -eq 0 ] || echo "$out" >&2
  exit $status
fi
echo "$conflicts"
echo "Conflicts: resolve them by hand." >&2
exit 1
