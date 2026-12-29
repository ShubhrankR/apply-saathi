import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { join } from 'node:path'
import type { ApplicationsResponse } from '../shared/application.ts'
import { parseApplications } from './parseApplications.ts'

// Only this computer can connect.
const HOST = '127.0.0.1'
const PORT = 3001

const careerOpsDir = process.env.CAREER_OPS_DIR?.trim()
const dataSource = careerOpsDir ? 'career-ops' : 'fixture'
const trackerPath = careerOpsDir
  ? join(careerOpsDir, 'data', 'applications.md')
  : join(import.meta.dirname, '..', 'fixtures', 'applications.md')

/** Blocks other websites from reaching this server through a DNS trick. */
function isLocalHost(host = ''): boolean {
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)
}

const server = createServer(async (req, res) => {
  const send = (status: number, body: unknown) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(body))
  }

  if (!isLocalHost(req.headers.host)) return send(403, { error: 'Local requests only' })
  if (req.method !== 'GET') return send(405, { error: 'This server is read-only' })
  if (req.url !== '/api/applications') return send(404, { error: 'Not found' })

  try {
    // Read on every request, so a page refresh shows the latest tracker.
    const applications = parseApplications(await readFile(trackerPath, 'utf8'))
    send(200, { dataSource, applications } satisfies ApplicationsResponse)
  } catch (error) {
    console.error(error)
    send(500, { error: 'Could not read the tracker. See the server log.' })
  }
})

server.listen(PORT, HOST, () => {
  console.log(`API on http://${HOST}:${PORT}, using ${dataSource === 'fixture' ? 'sample data' : 'career-ops data'}`)
})
