document.documentElement.classList.add('js')

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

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
        const changed = main.getAttribute('src') !== nextSrc
        main.src = nextSrc
        main.alt = nextAlt ?? ''
        if (changed) {
          main.classList.remove('is-swapping')
          void main.offsetWidth
          main.classList.add('is-swapping')
        }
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
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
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

function setupScrollUI() {
  const bar = document.querySelector('.scroll-progress span')
  const header = document.querySelector('.site-header')
  let queued = false

  const update = () => {
    queued = false
    const root = document.documentElement
    const max = root.scrollHeight - window.innerHeight
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    if (bar instanceof HTMLElement) bar.style.transform = `scaleX(${ratio})`
    header?.classList.toggle('is-scrolled', window.scrollY > 8)
  }

  const request = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(update)
  }

  window.addEventListener('scroll', request, { passive: true })
  window.addEventListener('resize', request)
  update()
}

function setupCounters() {
  const counters = Array.from(document.querySelectorAll('[data-count]'))
  if (counters.length === 0 || reducedMotion.matches || !('IntersectionObserver' in window)) return

  const animate = (el) => {
    const target = Number(el.getAttribute('data-count'))
    if (!Number.isFinite(target)) return
    const duration = 900
    const start = performance.now()
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      el.textContent = String(Math.round(target * eased))
      if (t < 1) requestAnimationFrame(step)
    }
    el.textContent = '0'
    requestAnimationFrame(step)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        observer.unobserve(entry.target)
        animate(entry.target)
      })
    },
    { threshold: 0.6 },
  )
  counters.forEach((el) => observer.observe(el))
}

function setupTilt() {
  const visual = document.querySelector('[data-tilt]')
  if (!(visual instanceof HTMLElement)) return
  if (reducedMotion.matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  visual.addEventListener('pointermove', (event) => {
    const rect = visual.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    visual.style.setProperty('--mx', x.toFixed(3))
    visual.style.setProperty('--my', y.toFixed(3))
    visual.classList.add('is-tilting')
  })

  visual.addEventListener('pointerleave', () => {
    visual.style.setProperty('--mx', '0')
    visual.style.setProperty('--my', '0')
    visual.classList.remove('is-tilting')
  })
}

setupGalleries()
setupReveal()
setupScrollUI()
setupCounters()
setupTilt()
