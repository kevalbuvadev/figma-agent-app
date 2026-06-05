import 'dotenv/config'

const fileId = process.env.FIGMA_FILE_ID
const token = process.env.FIGMA_TOKEN
const nodeId = '3:4'

const res = await fetch(
  `https://api.figma.com/v1/images/${fileId}?ids=${encodeURIComponent(nodeId)}&format=png&scale=2`,
  {
    headers: {
      'X-Figma-Token': token,
    },
  }
)

if (!res.ok) {
  console.error('Figma image API error:', res.status, await res.text())
  process.exit(1)
}

const data = await res.json()

console.log(data.images[nodeId])