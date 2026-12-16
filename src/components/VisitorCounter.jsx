import { useState } from 'react'

const COUNT_KEY = 'albertoVisitorCount'
const SESSION_KEY = 'albertoVisitCounted'
const START_COUNT = 1000

// There is no server, so the count is kept in this browser's localStorage.
// It goes up by one for every new visit (new browser session).
function readCount() {
  try {
    const stored = Number(localStorage.getItem(COUNT_KEY)) || START_COUNT
    if (sessionStorage.getItem(SESSION_KEY)) return stored

    const next = stored + 1
    localStorage.setItem(COUNT_KEY, String(next))
    sessionStorage.setItem(SESSION_KEY, '1')
    return next
  } catch {
    return START_COUNT
  }
}

function VisitorCounter() {
  const [count] = useState(readCount)

  return (
    <div className="visitor-counter" title="Number of visits to this website">
      <img
        src={`${import.meta.env.BASE_URL}logo.svg`}
        alt="Alberto Watch Company logo"
        width="22"
        height="22"
      />
      <span>Visitors</span>
      <strong>{count.toLocaleString()}</strong>
    </div>
  )
}

export default VisitorCounter
