import fs from 'node:fs'

const data = JSON.parse(fs.readFileSync('figma-output.json', 'utf8'))

function walk(node, depth = 0) {
  const indent = '  '.repeat(depth)

  console.log(`${indent}- ${node.name} | ${node.type} | ${node.id}`)

  if (node.children) {
    for (const child of node.children) {
      walk(child, depth + 1)
    }
  }
}

walk(data)