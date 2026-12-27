/* This is a script to create a new post folder with front-matter */

import { spawnSync } from "child_process"
import fs from "fs"
import path from "path"

function getDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

// "YYYYMMDD_name/index" is also accepted
const name = (process.argv[2] ?? "").replace(/(\/index)?(\.md)?\/?$/i, "")

if (!name || /[/\\]/.test(name) || name.startsWith(".")) {
  console.error(`Error: Invalid or missing post name
Usage: pnpm new-post <name>`)
  process.exit(1) // Terminate the script and return error code 1
}

const date = getDate()
const folder = /^\d{8}_/.test(name) ? name : `${date.replaceAll("-", "")}_${name}`
const postDir = path.join("src/content/posts", folder)
const postPath = path.join(postDir, "index.md")

if (fs.existsSync(postPath)) {
  console.error(`Error: File ${postPath} already exists`)
  process.exit(1)
}

fs.mkdirSync(path.join(postDir, "item"), { recursive: true })

const content = `---
title: '${name.replaceAll("'", "''")}'
published: ${date}
description: ''
image: ''
tags: []
category: ''
draft: false
lang: 'ja'
---

`

fs.writeFileSync(postPath, content)

console.log(`Post ${postPath} created`)

// Open in VS Code; skipped silently if the "code" command is not available
spawnSync("code", [postPath], { stdio: "ignore", shell: process.platform === "win32" })
