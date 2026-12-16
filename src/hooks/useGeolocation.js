import { useCallback, useState } from 'react'

// Reusable hook around the browser Geolocation API.
// Call locate() to ask for the visitor's position.
function useGeolocation() {
  const [position, setPosition] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const locate = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setError('Your browser does not support location services.')
      return
    }

    setLoading(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ lat: pos.coords.latitude, lon: pos.coords.longitude })
        setLoading(false)
      },
      (err) => {
        const messages = {
          1: 'Location permission was denied. Allow location in your browser to find the nearest store.',
          2: 'Your location is not available right now.',
          3: 'Finding your location took too long. Please try again.',
        }
        setError(messages[err.code] || 'Could not get your location.')
        setLoading(false)
      },
      { timeout: 10000, maximumAge: 60000 }
    )
  }, [])

  return { position, error, loading, locate }
}

export default useGeolocation
