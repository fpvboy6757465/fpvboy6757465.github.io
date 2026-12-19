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

setupGalleries()
