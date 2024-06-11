#!/usr/bin/env sh

current_branch=$(git branch --show-current)
repo_path=$(pwd)

# Clean generated svg files
for file in $(find $repo_path/docs/_mermaid/ -type f -name "*.svg" -printf "%p\n")
do
  rm $file
done

# Generate svg files
for file in $(find $repo_path/docs/_mermaid/ -type f -name "*.md" -printf "%p\n")
do
  dir=$(dirname "$file")
  name=$(basename "$file" ".md")
  $repo_path/node_modules/.bin/mmdc -i $file -o $(echo "$dir/$name.svg")
done