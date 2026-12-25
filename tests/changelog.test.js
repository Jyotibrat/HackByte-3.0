import test from 'node:test'
import assert from 'node:assert/strict'
import { approved, parseEntry } from '../scripts/changelog.mjs'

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

test('check file location, version and illustration', () => {
  assert.throws(() => parseEntry('entries/2024/release.md', text, new Set()), /Path/)
  for (const field of ['version: v1', 'art: unknown', 'titleExtra: test']) {
    assert.throws(() => parseEntry(file, text.replace('title:', field + '\ntitle:'), new Set()))
  }
})
test('check local image paths against the archive', () => {
  const body = text + '\n![Plan](../../assets/images/release/plan.png)'
  assert.throws(() => parseEntry(file, body, new Set()), /image/)
  assert.deepEqual(parseEntry(file, body, new Set(['assets/images/release/plan.png'])), entry)
})
