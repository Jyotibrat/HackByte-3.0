import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { argv, env } from 'node:process'
import { writeFile } from 'node:fs/promises'
import { approved, parseEntry } from './changelog.mjs'

export async function fetchFeed(request = fetch) {
  const repo = 'Jyotibrat/HackByte-3.0'
  async function get(path, raw = false) {
    const headers = { Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json' }
    if (env.CHANGELOG_READ_TOKEN) headers.Authorization = 'Bearer ' + env.CHANGELOG_READ_TOKEN
    const response = await request('https://api.github.com/repos/' + repo + path, {
      headers, signal: AbortSignal.timeout(20000)
    })
    assert(response.ok, 'GitHub changelog request failed ' + response.status + ' ' + path)
    return raw ? response.text() : response.json()
  }

  const runs = await get('/actions/runs?branch=changelog&event=push&status=success&per_page=100')
  const run = runs.workflow_runs.find(item =>
    item.path === '.github/workflows/validate-changelog.yml' &&
    item.head_repository?.full_name === repo)
  assert(run && /^[0-9a-f]{40}$/.test(run.head_sha), 'No successful changelog validation found')
  const sha = run.head_sha
  console.log('Building changelog from', sha)
  const read = file => get('/contents/' + file + '?ref=' + sha, true)
  const index = JSON.parse(await read('index.json'))
  assert(Array.isArray(index.entries), 'Invalid changelog index')
  const tree = await get('/git/trees/' + sha + '?recursive=1')
  assert(!tree.truncated, 'Incomplete changelog tree')
  const files = new Set(tree.tree.filter(item => item.type === 'blob').map(item => item.path))
  const records = new Map()
  for (const file of index.entries) {
    assert(/^entries\/\d{4}\/[a-z0-9-]+\.md$/.test(file) && files.has(file), 'Invalid entry path ' + file)
    records.set(file, parseEntry(file, await read(file), files))
  }
  return approved(index, records)
}

if (argv[1] && import.meta.url === pathToFileURL(argv[1]).href && env.CHANGELOG_SOURCE === 'github') {
  const entries = await fetchFeed()
  await writeFile('src/data/changelog.json', JSON.stringify(entries, null, 2) + '\n')
}
