import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parseApplications } from './parseApplications.ts'

const fixture = readFileSync(new URL('../fixtures/applications.md', import.meta.url), 'utf8')

test('parses every fixture row', () => {
  const applications = parseApplications(fixture)
  assert.equal(applications.length, 6)
  assert.deepEqual(applications[1], {
    id: '2',
    date: '2026-01-06',
    company: 'Paper Kite Labs',
    role: 'Angular Developer',
    status: 'Applied',
    location: 'Pune',
    source: 'Instahyre',
  })
})

test('uses the link label as source, and null when the location is not recorded', () => {
  const last = parseApplications(fixture)[5]
  assert.equal(last?.source, 'lever')
  assert.equal(last?.location, null)
})

test('finds columns by name, and gives rows without a number a unique id', () => {
  const markdown = [
    '| Company | # | Status | Role | Date |',
    '|---|---|---|---|---|',
    '| Acme | N/A | Applied | Dev | 2026-01-01 |',
    '| Beta | — | Applied | Dev | 2026-01-02 |',
  ].join('\n')
  const applications = parseApplications(markdown)
  assert.deepEqual(applications.map(({ id, company }) => [id, company]), [['row-1', 'Acme'], ['row-2', 'Beta']])
})

test('an empty tracker gives an empty list, and a broken one throws', () => {
  const [header, separator] = fixture.split('\n').filter((line) => line.startsWith('|'))
  assert.deepEqual(parseApplications(`${header}\n${separator}`), [])
  assert.throws(() => parseApplications('no table here'), /No table/)
  assert.throws(() => parseApplications('| # | Date |\n|---|---|'), /missing columns: company, role, status/)
})
