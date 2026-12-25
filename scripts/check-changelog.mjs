import { readFileSync, readdirSync } from 'node:fs'
import { argv } from 'node:process'
import { approved, parseEntry } from './changelog.mjs'

const root = argv[2] || '../changelog'
const read = path => readFileSync(root + '/' + path, 'utf8')
const files = new Set(['entries', 'assets'].flatMap(dir =>
  readdirSync(root + '/' + dir, { recursive: true, withFileTypes: true })
    .filter(item => item.isFile())
    .map(item => (item.parentPath + '/' + item.name).replaceAll('\\', '/'))
    .map(path => path.slice(path.lastIndexOf('/' + dir + '/') + 1))))
const records = new Map()
for (const file of files) {
  if (!file.startsWith('entries/') || !file.endsWith('.md')) continue
  try {
    records.set(file, parseEntry(file, read(file), files))
  } catch (error) {
    throw new Error(file + ': ' + error.message, { cause: error })
  }
}
const entries = approved(JSON.parse(read('index.json')), records)
console.log(records.size, 'validated,', entries.length, 'approved')
