import 'dotenv/config'

const fileId = process.env.FIGMA_FILE_ID
const token = process.env.FIGMA_TOKEN

const res = await fetch(
  `https://api.figma.com/v1/files/${fileId}`,
  {
    headers: {
      'X-Figma-Token': token,
    },
  }
)

const data = await res.json()

console.log(JSON.stringify(data.document, null, 2))