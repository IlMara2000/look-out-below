// Checks that the Worker serves every page the app declares, and nothing more.
// The app's routes are read from src/App.tsx, the Worker's from the values it
// exports. Run with `npm test`.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { devlog } from '../src/content.ts'
import { DEVLOG_SLUGS, SPA_ROUTES } from '../src/worker/index.ts'

function appRoutes() {
  const source = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
  const pages = []
  for (const [, attrs] of source.matchAll(/<Route\b([^>]*)>/g)) {
    const path = /\bpath="([^"]*)"/.exec(attrs)?.[1]
    if (path === undefined) {
      if (/\bindex\b/.test(attrs)) pages.push('/')
      continue
    }
    if (path === '*') continue // the not-found catch-all, not a page
    pages.push('/' + path)
  }
  return pages
}

const pages = appRoutes()
const fixed = pages.filter((p) => !p.includes(':')).sort()
const dynamic = pages.filter((p) => p.includes(':')).sort()

test('every page in App.tsx is served by the Worker', () => {
  assert.deepEqual([...SPA_ROUTES].sort(), fixed)
})

test('the only dynamic page is the devlog post, backed by its slugs', () => {
  assert.deepEqual(dynamic, ['/devlog/:slug'])
  assert.deepEqual([...DEVLOG_SLUGS].sort(), devlog.posts.map((p) => p.slug).sort())
})
