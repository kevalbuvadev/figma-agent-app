import 'dotenv/config'

const fileId = process.env.FIGMA_FILE_ID
const token = process.env.FIGMA_TOKEN

const res = await fetch(`https://api.figma.com/v1/files/${fileId}`, {
  headers: {
    'X-Figma-Token': token,
  },
})

if (!res.ok) {
  console.error('Figma API error:', res.status, await res.text())
  process.exit(1)
}

const data = await res.json()

console.log('✅ Connected to Figma')
console.log('File name:', data.name)
console.log('Top level pages:', data.document.children.map((p) => p.name))