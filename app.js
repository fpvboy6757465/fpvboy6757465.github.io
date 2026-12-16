document.documentElement.classList.add('js')

function setupGalleries() {
  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const main = gallery.querySelector('[data-gallery-main]')
    const thumbs = Array.from(gallery.querySelectorAll('.gallery__thumb'))
    if (!(main instanceof HTMLImageElement) || thumbs.length === 0) return

    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const nextSrc = thumb.getAttribute('data-src')
        const nextAlt = thumb.getAttribute('data-alt')
        if (!nextSrc || !(thumb instanceof HTMLButtonElement)) return
        main.src = nextSrc
        main.alt = nextAlt ?? ''
        thumbs.forEach((item) => {
          const active = item === thumb
          item.classList.toggle('is-active', active)
          if (item instanceof HTMLButtonElement) item.setAttribute('aria-pressed', String(active))
        })
      })
    })
  })
}

function setupReveal() {
  const items = Array.from(document.querySelectorAll('.reveal'))
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )

  items.forEach((item) => observer.observe(item))
}

setupGalleries()
setupReveal()
