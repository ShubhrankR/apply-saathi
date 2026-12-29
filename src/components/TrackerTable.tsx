import type { Application } from '../../shared/application.ts'
import {StatusBadge} from './StatusBadge.tsx'

interface TrackerTableProps {
  applications: Application[]
}

export function TrackerTable({ applications }: TrackerTableProps) {
  if (applications.length === 0) {
    return <p>No applications yet.</p>
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">Company</th>
            <th scope="col">Role</th>
            <th scope="col">Location</th>
            <th scope="col">Status</th>
            <th scope="col">Date</th>
            <th scope="col">Source</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application.id}>
              <th scope="row">{application.company}</th>
              <td>{application.role}</td>
              <td>{application.location ?? '—'}</td>
              <td><StatusBadge status={application.status} /></td>
              <td className="date">{application.date}</td>
              <td>{application.source ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
