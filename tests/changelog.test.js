import test from 'node:test'
import assert from 'node:assert/strict'
import { approved, parseEntry } from '../scripts/changelog.mjs'
import { fetchFeed } from '../scripts/build-changelog.mjs'

const file = 'entries/2025/2025-03-01-release.md'
const text = `---
id: release
date: "2025-03-01"
title: Release
category: Models
summary: First release
---
Details`
const entry = parseEntry(file, text, new Set())
test('reject invalid front matter and missing content', () => {
  for (const bad of [text.replace('id:', 'slug:'), text.replace('03-01', '02-30'),
    text.replace('Models', 'Other'), text.replace('Details', ''),
    text.replace('title:', 'id: second\ntitle:'), text.replace('Details', '![](missing.png)'),
    text.replace('title:', 'link: /hello\ntitle:'),
    text.replace('title:', 'action: Open\nlink: //example.com\ntitle:')]) {
    assert.throws(() => parseEntry(file, bad, new Set()))
  }
})
test('publish only approved entries in date order', () => {
  const records = new Map([[file, entry], ['draft', { id: 'later', date: '2025-04-01' }]])
  const select = entries => approved({ entries }, records, '2025-05-01')
  assert.deepEqual(select([file]), [entry])
  for (const paths of [[file, file], ['missing'], [file, 'draft']]) assert.throws(() => select(paths))
  assert.throws(() => approved({ entries: [file] }, records, '2025-02-28'))
  records.set('draft', entry)
  assert.throws(() => select([file]), /Duplicate id/)
})
test('build uses one validated revision for all files', async () => {
  const sha = 'a'.repeat(40)
  const mock = async url => {
    if (url.includes('/actions/runs?')) return Response.json({ workflow_runs: [{ path: 'other' }, {
      path: '.github/workflows/validate-changelog.yml', head_sha: sha,
      head_repository: { full_name: 'Jyotibrat/HackByte-3.0' }
    }] })
    assert(url.includes(sha))
    if (url.includes('/git/trees/')) return Response.json({ tree: [{ path: file, type: 'blob' }] })
    if (url.includes('index.json')) return Response.json({ entries: [file] })
    return new Response(text)
  }
  assert.deepEqual(await fetchFeed(mock), [entry])
  await assert.rejects(fetchFeed(async () => Response.json({ workflow_runs: [] })))
  await assert.rejects(fetchFeed(async () => new Response('', { status: 403 })), /403/)
})
