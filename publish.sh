#!/bin/sh
# Creates or updates the description, the topics and the template flag of each repository.
# Usage: sh publish.sh go-cli-template rust-cli-template   (or no names, for all of them)
set -eu
cd "$(dirname "$0")"
[ $# -gt 0 ] || set -- $(node -p "Object.keys(require('./templates.json')).join(' ')")
for name; do
  description=$(node -p "require('./templates.json')['$name'].description")
  gh repo edit "whoisclebs/$name" --template --description "$description"
  node -p "JSON.stringify({ names: require('./templates.json')['$name'].topics })" |
    gh api -X PUT "repos/whoisclebs/$name/topics" --input - --silent
  echo "$name"
done
