// Scroll and pointer motion (redesign). Loaded by client.js only when the
// reader has not asked for reduced motion and only after their first scroll,
// touch, key or pointer move, so it never competes with the first paint.
// Everything here is enhancement: with JS off, or before this loads, every
// element is already visible in its final place.
//
// GSAP 3.15.1 (GreenSock "standard no-charge" licence, free for commercial use).
// Patterns follow GreenSock's own gsap-scrolltrigger and gsap-performance
// guidance: transforms and opacity only, ScrollTrigger.batch for reveals,
// scrub only where scroll itself is the explanation, quickTo for pointer tilt.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ease = 'expo.out' // close to the site's --site-ease-out curve
const inView = (el) => el.getBoundingClientRect().top < window.innerHeight * 0.92

export function init() {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    reveals()
    stageScroll()
    walkthroughs()
    tilt()
  })
  // Fonts or the optional photographs can shift positions after load.
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}

// Elements marked data-reveal rise 20px and fade in once, in reading order.
// Anything already on screen when this runs is left exactly as it is, so
// nothing a reader is looking at ever disappears.
function reveals() {
  const targets = gsap.utils.toArray('[data-reveal] > *, [data-reveal-self]').filter((el) => !inView(el))
  if (!targets.length) return
  gsap.set(targets, { autoAlpha: 0, y: 20 })
  ScrollTrigger.batch(targets, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease, stagger: 0.08, overwrite: true, clearProps: 'transform,opacity,visibility' }),
  })
}

// Phones on stages. In the hero, scrolling slides the phone up so the rest
// of its screen comes into view; on the two-app stages the phones settle.
function stageScroll() {
  const hero = document.querySelector('[data-stage="hero"]')
  if (hero) {
    gsap.to(hero.querySelector('.stage__float'), {
      y: () => -Math.min(180, hero.offsetHeight * 0.3),
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top 12%', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
    })
  }
  for (const stage of document.querySelectorAll('[data-stage="settle"]')) {
    gsap.fromTo(stage.querySelector('.stage__float'), { y: 56 }, {
      y: -24,
      ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom 30%', scrub: 0.6 },
    })
  }
}

// "Point at a feature, see it in the app." Each feature (data-spot) lights up
// the matching part of the phone (data-spot-target) as it crosses the middle
// of the screen, or while it is hovered. Only classes change here; the ring
// and the icon colour are CSS transitions (site.css, "Walkthrough").
function walkthroughs() {
  for (const col of document.querySelectorAll('[data-walkthrough]')) {
    const items = [...col.querySelectorAll('[data-spot]')]
    if (!items.length) continue
    let current = null
    let hovered = null
    const show = (key) => {
      if (key === current) return
      current = key
      for (const li of items) li.classList.toggle('is-active', li.dataset.spot === key)
      for (const t of col.querySelectorAll('[data-spot-target]')) t.classList.toggle('is-spot', t.dataset.spotTarget === key)
    }
    for (const li of items) {
      ScrollTrigger.create({
        trigger: li,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (self) => { if (self.isActive && !hovered) show(li.dataset.spot) },
      })
      li.addEventListener('pointerenter', () => { hovered = li.dataset.spot; show(hovered) })
      li.addEventListener('pointerleave', () => { hovered = null })
    }
    ScrollTrigger.create({ trigger: col, start: 'top 60%', end: 'bottom 40%', onLeave: () => show(null), onLeaveBack: () => show(null) })
  }
}

// A few degrees of tilt following the pointer over the hero stage, on devices
// with a fine pointer only. Decorative, so it springs back on leave.
function tilt() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const stage = document.querySelector('[data-stage="hero"]')
  const float = stage?.querySelector('.stage__float')
  if (!float) return
  gsap.set(float, { transformPerspective: 900 })
  const rx = gsap.quickTo(float, 'rotationX', { duration: 0.6, ease: 'power3' })
  const ry = gsap.quickTo(float, 'rotationY', { duration: 0.6, ease: 'power3' })
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect()
    ry(((e.clientX - r.left) / r.width - 0.5) * 6)
    rx(-((e.clientY - r.top) / r.height - 0.5) * 6)
  })
  stage.addEventListener('pointerleave', () => { rx(0); ry(0) })
}
