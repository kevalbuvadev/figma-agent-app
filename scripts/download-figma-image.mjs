import fs from 'node:fs/promises'
import 'dotenv/config'

const fileId = process.env.FIGMA_FILE_ID
const token = process.env.FIGMA_TOKEN
const nodeId = '3:4'

const imageRes = await fetch(
  `https://api.figma.com/v1/images/${fileId}?ids=${encodeURIComponent(nodeId)}&format=png&scale=2`,
  {
    headers: {
      'X-Figma-Token': token,
    },
  }
)

const imageData = await imageRes.json()
const imageUrl = imageData.images[nodeId]

const downloadRes = await fetch(imageUrl)
const buffer = Buffer.from(await downloadRes.arrayBuffer())

await fs.mkdir('figma-assets', { recursive: true })
await fs.writeFile('figma-assets/cascal-reference.png', buffer)

console.log('✅ Saved figma-assets/cascal-reference.png')