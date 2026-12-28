/** One row of the career-ops tracker. `null` means the tracker doesn't say. */
export interface Application {
  id: string
  /** YYYY-MM-DD */
  date: string
  company: string
  role: string
  status: string
  location: string | null
  /** Where it was applied or found, e.g. "Instahyre" or "ashby". */
  source: string | null
}

export interface ApplicationsResponse {
  dataSource: 'fixture' | 'career-ops'
  applications: Application[]
}
