import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { argv, env } from 'node:process'
import { writeFile } from 'node:fs/promises'
import { load, JSON_SCHEMA } from 'js-yaml'

// The archive owns editorial rules. Only import fields the website can render.
function summaryForPage(file, markdown) {
  const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(markdown)
  assert(header, 'Missing front matter in ' + file)
  const { id, date, title, category, summary, art, link, action } = load(header[1], { schema: JSON_SCHEMA })
  assert([id, date, title, category, summary].every(value => typeof value === 'string' && value.trim()),
    'Missing display field in ' + file)
  assert(Number.isFinite(Date.parse(date)), 'Invalid display date in ' + file)
  assert(art === undefined || ['gallery', 'plan'].includes(art), 'Unsupported illustration in ' + file)
  if (link !== undefined || action !== undefined) {
    assert(typeof action === 'string' && action.trim() && typeof link === 'string' &&
      !/[\s\\]/.test(link) && (/^\/(?!\/)/.test(link) || (/^https:\/\/[^/]/.test(link) && URL.canParse(link))),
    'Invalid display link in ' + file)
  }
  return { id, date, title, category, summary, ...(art && { art }), ...(link && { link, action }) }
}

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
  const entries = []
  for (const file of index.entries) {
    assert(typeof file === 'string' && /^entries\/\d{4}\/[a-z0-9-]+\.md$/.test(file), 'Invalid entry path ' + file)
    entries.push(summaryForPage(file, await read(file)))
  }
  return entries
}

if (argv[1] && import.meta.url === pathToFileURL(argv[1]).href && env.CHANGELOG_SOURCE === 'github') {
  const entries = await fetchFeed()
  await writeFile('src/data/changelog.json', JSON.stringify(entries, null, 2) + '\n')
}
