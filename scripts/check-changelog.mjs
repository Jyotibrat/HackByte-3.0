import { readFileSync, readdirSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import { approved, parseEntry } from './changelog.mjs'

const root = resolve(import.meta.dirname, '..')
const read = path => readFileSync(root + '/' + path, 'utf8')
const files = new Set(['entries', 'assets'].flatMap(dir =>
  readdirSync(root + '/' + dir, { recursive: true, withFileTypes: true })
    .filter(item => item.isFile())
    .map(item => relative(root, resolve(item.parentPath, item.name)).split(sep).join('/'))))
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
