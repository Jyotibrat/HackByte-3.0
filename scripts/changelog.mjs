import assert from 'node:assert/strict'
import { posix } from 'node:path'
import { load, JSON_SCHEMA } from 'js-yaml'

const required = ['id', 'date', 'category', 'title', 'summary']
const fields = [...required, 'link', 'action', 'art', 'version']

export function parseEntry(file, markdown, files) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\s*\n([\s\S]+)$/.exec(markdown)
  assert(match && match[2].trim(), 'Expected YAML front matter and Markdown body')
  const data = load(match[1], { schema: JSON_SCHEMA })
  for (const key of new Set([...required, ...Object.keys(data)])) {
    assert(fields.includes(key), 'Unknown field ' + key)
    assert(typeof data[key] === 'string' && data[key].trim() && data[key].trim() === data[key], 'Invalid or missing ' + key)
  }
  const { id, date, category, link, action, art, version } = data
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id), 'Invalid id')
  assert(/^\d{4}-\d\d-\d\d$/.test(date) && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().startsWith(date), 'Invalid date')
  assert(file === 'entries/' + date.slice(0, 4) + '/' + date + '-' + id + '.md', 'Path must match date and id')
  assert(['Product', 'Models', 'Research', 'Fixes'].includes(category), 'Invalid category')
  assert(!art || ['gallery', 'plan'].includes(art), 'Invalid art')
  assert(!version || /^\d+\.\d+\.\d+$/.test(version), 'Use version X.Y.Z')
  assert(Boolean(link) === Boolean(action), 'Supply link and action together')
  if (link) {
    assert(!/[\s\\]/.test(link) && (/^\/(?!\/)/.test(link) ||
      (/^https:\/\/[^/]/.test(link) && URL.canParse(link))), 'Invalid link')
  }
  for (const [, alt, src] of match[2].matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
    assert(alt.trim(), 'Image needs alt text')
    if (src.startsWith('https://')) continue
    const path = posix.join(posix.dirname(file), src)
    assert(path.startsWith('assets/images/' + id + '/') && files.has(path), 'Missing or misplaced image ' + src)
  }
  return data
}

export function approved(index, records, today = new Date().toISOString().slice(0, 10)) {
  assert(Array.isArray(index.entries), 'Expected entries array in index.json')
  assert(new Set(index.entries).size === index.entries.length, 'Duplicate index path')
  const ids = new Set()
  for (const { id } of records.values()) {
    assert(!ids.has(id), 'Duplicate id ' + id)
    ids.add(id)
  }
  let previous = today
  return index.entries.map(file => {
    const entry = records.get(file)
    assert(entry, 'Missing entry ' + file)
    assert(entry.date <= previous, 'Future or out-of-order date in ' + file)
    previous = entry.date
    return entry
  })
}
