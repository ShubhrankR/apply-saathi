import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import type { ApplicationsResponse } from '../shared/application.ts'
import { App } from './App.tsx'
import './index.css'

const root = createRoot(document.getElementById('root')!)

// Step 1 only: load the data once, before React renders anything.
// Step 3 moves this into React, with proper loading and error states.
try {
  const response = await fetch('/api/applications')
  if (!response.ok) throw new Error(`The API answered ${response.status}`)
  const data = (await response.json()) as ApplicationsResponse

  root.render(
    <StrictMode>
      <App {...data} />
    </StrictMode>,
  )
} catch (error) {
  console.error(error)
  root.render(<p role="alert">Couldn't load the tracker. Check the terminal running "npm run dev".</p>)
}
