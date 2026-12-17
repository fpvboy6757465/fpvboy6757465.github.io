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

  const show = () => {
    items.forEach((item) => {
      if (item.classList.contains('is-visible')) return
      if (item.getBoundingClientRect().top < window.innerHeight * 0.92) {
        item.classList.add('is-visible')
      }
    })
  }

  let queued = false
  const requestShow = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      show()
    })
  }

  window.addEventListener('scroll', requestShow, { passive: true })
  window.addEventListener('resize', requestShow)
  show()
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
    const duration = 1100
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

function setupSpotlight() {
  if (reducedMotion.matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  document.querySelectorAll('.spot').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (!(card instanceof HTMLElement)) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--px', `${((event.clientX - rect.left) / rect.width) * 100}%`)
      card.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height) * 100}%`)
    })
  })
}

/* Canvas starfield: slow drift, twinkle and occasional shooting stars. */
function setupSpace() {
  const canvas = document.getElementById('space')
  if (!(canvas instanceof HTMLCanvasElement)) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const palette = ['#ffffff', '#bfe9ff', '#cdc6ff', '#ffe3b3']
  let width = 0
  let height = 0
  let dpr = 1
  let stars = []
  let shooting = []
  let raf = 0
  let last = 0
  let visible = true
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 }

  const seedStars = () => {
    const count = Math.min(240, Math.max(70, Math.round((width * height) / 11000)))
    stars = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.35 + 0.25,
      depth: Math.random() * 0.8 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.9 + 0.25,
      color: palette[i % palette.length],
      vx: (Math.random() - 0.5) * 0.035,
      vy: (Math.random() - 0.5) * 0.025,
    }))
  }

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    seedStars()
    if (reducedMotion.matches) drawStatic()
  }

  const drawStatic = () => {
    ctx.clearRect(0, 0, width, height)
    stars.forEach((star) => {
      ctx.globalAlpha = 0.65
      ctx.fillStyle = star.color
      ctx.beginPath()
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.globalAlpha = 1
  }

  const spawnShootingStar = () => {
    const fromLeft = Math.random() > 0.35
    shooting.push({
      x: fromLeft ? Math.random() * width * 0.35 : width * (0.65 + Math.random() * 0.3),
      y: Math.random() * height * 0.35,
      vx: fromLeft ? 5.5 + Math.random() * 2.6 : -(5.5 + Math.random() * 2.6),
      vy: 2.4 + Math.random() * 1.8,
      life: 0,
      max: 70 + Math.random() * 35,
    })
  }

  const frame = (now) => {
    raf = 0
    if (!visible) return
    const dt = last ? Math.min(50, now - last) : 16
    last = now

    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04

    ctx.clearRect(0, 0, width, height)
    const t = now / 1000

    stars.forEach((star) => {
      star.x += star.vx * dt
      star.y += star.vy * dt
      if (star.x < -4) star.x = width + 4
      if (star.x > width + 4) star.x = -4
      if (star.y < -4) star.y = height + 4
      if (star.y > height + 4) star.y = -4

      const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * star.speed + star.phase))
      const px = star.x + pointer.x * 14 * star.depth
      const py = star.y + pointer.y * 14 * star.depth
      ctx.globalAlpha = Math.min(1, twinkle * (0.35 + star.depth * 0.65))
      ctx.fillStyle = star.color
      ctx.beginPath()
      ctx.arc(px, py, star.r, 0, Math.PI * 2)
      ctx.fill()
    })

    shooting = shooting.filter((s) => s.life < s.max)
    shooting.forEach((s) => {
      const fade = Math.sin((s.life / s.max) * Math.PI)
      const tx = s.x - s.vx * 12
      const ty = s.y - s.vy * 12
      const grad = ctx.createLinearGradient(s.x, s.y, tx, ty)
      grad.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`)
      grad.addColorStop(1, 'rgba(125,233,255,0)')
      ctx.globalAlpha = 1
      ctx.strokeStyle = grad
      ctx.lineWidth = 1.6
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(tx, ty)
      ctx.stroke()
      s.x += s.vx * (dt / 16)
      s.y += s.vy * (dt / 16)
      s.life += dt / 16
    })

    if (Math.random() < 0.0028 && shooting.length < 2) spawnShootingStar()
    ctx.globalAlpha = 1
    raf = requestAnimationFrame(frame)
  }

  const start = () => {
    if (raf || reducedMotion.matches || !visible) return
    last = 0
    raf = requestAnimationFrame(frame)
  }

  const stop = () => {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  resize()
  if (reducedMotion.matches) {
    drawStatic()
    return
  }
  start()

  let resizeTimer = 0
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      resize()
      if (!reducedMotion.matches) start()
    }, 150)
  })

  window.addEventListener(
    'pointermove',
    (event) => {
      pointer.tx = (event.clientX / width - 0.5) * 2
      pointer.ty = (event.clientY / height - 0.5) * 2
    },
    { passive: true },
  )

  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden
    if (visible) start()
    else stop()
  })

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', () => {
      stop()
      if (reducedMotion.matches) drawStatic()
      else start()
    })
  }
}

setupGalleries()
setupReveal()
setupScrollUI()
setupCounters()
setupTilt()
setupSpotlight()
setupSpace()
