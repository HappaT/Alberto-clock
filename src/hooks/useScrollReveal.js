import { useEffect } from 'react'

// Fades and pops sections in as they scroll into view (the "cinematic" effect).
// Elements matching `selector` inside `rootRef` get data-reveal="out" (hidden), then
// data-reveal="in" once they are on screen. The look is defined in Home.css.
// Pass `deps` for anything that adds new sections later (for example loaded data).
function useScrollReveal(rootRef, selector, deps = []) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // reveal what is visible, and anything already scrolled past
          const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0
          if (entry.isIntersecting || scrolledPast) {
            entry.target.dataset.reveal = 'in'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    root.querySelectorAll(selector).forEach((el) => {
      if (el.dataset.reveal !== 'in') {
        el.dataset.reveal = 'out'
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export default useScrollReveal
