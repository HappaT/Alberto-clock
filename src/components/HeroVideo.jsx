import { useEffect, useRef } from 'react'
import heroVideo from '../assets/hero/hero.mp4'
import heroPoster from '../assets/hero/hero-poster.jpg'

// Silent looping video behind the hero text. The poster image shows while it loads, and
// stays still for visitors who have "reduce motion" turned on.
function HeroVideo() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true // browsers only autoplay muted video
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      video.pause()
      return
    }
    video.play()?.catch(() => {}) // autoplay can be blocked; the poster stays visible
  }, [])

  return (
    <video
      ref={videoRef}
      className="hero-video"
      src={heroVideo}
      poster={heroPoster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}

export default HeroVideo
