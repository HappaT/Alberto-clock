import { useEffect, useState } from 'react'

// Loads watches.json once per page. Returns { data, error }.
function useWatches() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}watches.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load the watch collection.')
        return res.json()
      })
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  return { data, error }
}

export default useWatches
