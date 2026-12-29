import type { ApplicationsResponse } from '../shared/application.ts'
import { TrackerTable } from './components/TrackerTable.tsx'

export function App({ dataSource, applications }: ApplicationsResponse) {
  return (
    <main>
      <h1>Tracker</h1>
      <p className="summary">
        {applications.length} jobs{dataSource === 'fixture' && ' (sample data)'}
      </p>
      <TrackerTable applications={applications} />
    </main>
  )
}
