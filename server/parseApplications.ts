import type { Application } from '../shared/application.ts'

const REQUIRED_COLUMNS = ['#', 'date', 'company', 'role', 'status']

function splitRow(line: string): string[] {
  // "| a | b |" -> ["a", "b"]. career-ops never writes a pipe inside a cell.
  return line.trim().slice(1, -1).split('|').map((cell) => cell.trim())
}

/** Reads one "; "-separated part of the notes, e.g. "Location: Pune". */
function readNote(notes: string, prefix: string): string | null {
  const part = notes.split(';').map((text) => text.trim()).find((text) => text.startsWith(prefix))
  return part?.slice(prefix.length).trim() || null
}

/** "[ashby](https://...)" -> "ashby" */
function linkLabel(cell: string): string | null {
  return /^\[([^\]]+)\]\(/.exec(cell)?.[1] ?? null
}

/** Turns the career-ops tracker table into objects. Columns are found by name, not position. */
export function parseApplications(markdown: string): Application[] {
  const rows = markdown.split(/\r?\n/).filter((line) => /^\s*\|.*\|\s*$/.test(line)).map(splitRow)
  const [header, ...body] = rows
  if (!header) throw new Error('No table found in the tracker')

  const columns = header.map((name) => name.toLowerCase())
  const missing = REQUIRED_COLUMNS.filter((name) => !columns.includes(name))
  if (missing.length > 0) throw new Error(`The tracker is missing columns: ${missing.join(', ')}`)

  return body
    .filter((cells) => !cells.every((cell) => /^:?-+:?$/.test(cell)))
    .map((cells, index) => {
      const cell = (name: string) => cells[columns.indexOf(name)] ?? ''
      const notes = cell('notes')
      return {
        // Rows without a number still need a unique id.
        id: /^\d+$/.test(cell('#')) ? cell('#') : `row-${index + 1}`,
        date: cell('date'),
        company: cell('company'),
        role: cell('role'),
        status: cell('status'),
        location: cell('location') || readNote(notes, 'Location:'),
        source: readNote(notes, 'Applied via ') ?? linkLabel(cell('url')),
      }
    })
}
