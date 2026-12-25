import test from 'node:test'
import assert from 'node:assert/strict'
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
const entry = { id: 'release', date: '2025-03-01', category: 'Models', title: 'Release', summary: 'First release' }
test('build uses one validated revision for all files', async () => {
  const sha = 'a'.repeat(40)
  const mock = async url => {
    if (url.includes('/actions/runs?')) return Response.json({ workflow_runs: [{ path: 'other' }, {
      path: '.github/workflows/validate-changelog.yml', head_sha: sha,
      head_repository: { full_name: 'Jyotibrat/HackByte-3.0' }
    }] })
    assert(url.includes(sha))
    if (url.includes('index.json')) return Response.json({ entries: [file] })
    return new Response(text)
  }
  assert.deepEqual(await fetchFeed(mock), [entry])
  for (const field of ['link: javascript:alert(1)\naction: View', 'art: unknown', 'date: invalid', 'title: []']) {
    const body = /^(date|title):/.test(field)
      ? text.replace(new RegExp('^' + field.split(':')[0] + ':.*$', 'm'), field)
      : text.replace('id:', field + '\nid:')
    await assert.rejects(fetchFeed(url => url.includes(file) ? new Response(body) : mock(url)), /display|illustration/)
  }
  await assert.rejects(fetchFeed(async () => Response.json({ workflow_runs: [] })))
  await assert.rejects(fetchFeed(async () => new Response('', { status: 403 })), /403/)
})
