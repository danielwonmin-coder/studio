'use strict'

const one = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const menu = one('.toggle')
const viewer = one('#viewer')
const number = n => String(n).padStart(2, '0')
const expanded = button => button.getAttribute('aria-expanded') === 'true'
function setMenu(open) { menu.setAttribute('aria-expanded', String(open)) }

menu.onclick = () => setMenu(!expanded(menu))
function dismissPins() {
  all('.pin[aria-expanded=true]').forEach(pin => pin.setAttribute('aria-expanded', 'false'))
}
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
  const pin = event.target.closest('.pin')
  const shouldOpen = pin && !expanded(pin)
  dismissPins()
  if (shouldOpen) pin.setAttribute('aria-expanded', 'true')
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (expanded(menu)) {
    setMenu(false)
    menu.focus()
  }
  dismissPins()
})

function swipe(element, move) {
  let start
  element.addEventListener('touchstart', event => {
    const touch = event.touches[0]
    start = event.touches.length === 1 && !event.target.closest('a,button,video,.large')
      ? [touch.clientX,touch.clientY] : null
  }, {passive:true})
  element.addEventListener('touchend', event => {
    if (!start) return
    const dx = event.changedTouches[0].clientX - start[0]
    const dy = event.changedTouches[0].clientY - start[1]
    if (Math.abs(dx) > Math.max(48, Math.abs(dy)*1.6)) move(dx > 0 ? -1 : 1)
    start = null
  }, {passive:true})
}
function navigation(root, move) {
  root.querySelectorAll('[data-step]').forEach(btn => {
    btn.onclick = () => move(Number(btn.dataset.step))
  })
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.target.closest('video') || expanded(menu)) return
    if (viewer ? !viewer.open : root.getBoundingClientRect().bottom < innerHeight*.45) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  })
}

function showFeatured() {
  const slides = all('.showcase')
  const thumbs = all('.thumbs button')
  let active = 0
  function show(i) {
    if (active === i) return
    dismissPins()
    slides[active].hidden = true
    thumbs[active].setAttribute('aria-pressed','false')
    active = i
    slides[i].hidden = false
    slides[i].classList.add('switched')
    thumbs[i].setAttribute('aria-pressed','true')
    one('#current').textContent = number(i+1)
    one('.track').style.setProperty('--offset', i*100+'%')
  }
  const move = delta => show((active + delta + slides.length) % slides.length)
  navigation(one('.feature'), move)
  swipe(one('#slides'), move)
  thumbs.forEach((thumb,i) => thumb.onclick = () => show(i))
  all('.pin').forEach(pin => {
    pin.onblur = () => pin.setAttribute('aria-expanded','false')
  })
}

function workIndex() {
  const catalog = one('#catalog')
  const cards = all('#catalog a')
  function choices(selector, change) {
    const buttons = all(selector)
    buttons.forEach(btn => btn.onclick = () => {
      buttons.forEach(other => other.setAttribute('aria-pressed',String(btn === other)))
      change(btn.dataset)
    })
  }
  choices('[data-group]', ({group}) => {
    cards.forEach(card => card.hidden = group !== 'All' && card.dataset.type !== group)
    one('#work-title sup').textContent = number(cards.filter(card => !card.hidden).length)
  })
  choices('[data-mode]', ({mode}) => catalog.className = mode)
}

// Start each film on entry, so visitors can still pause a clip manually.
const observePlayback = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    const covered = viewer?.open && !viewer.contains(target)
    if (!isIntersecting || document.hidden || covered) target.pause()
    else if (!reduced.matches) target.play().catch(() => {})
  }
})
function watchVideos() {
  observePlayback.disconnect()
  all('video').forEach(video => {
    video.autoplay = false
    if (document.hidden || reduced.matches || (viewer?.open && !viewer.contains(video))) video.pause()
    observePlayback.observe(video)
  })
}
document.addEventListener('visibilitychange', watchVideos)
reduced.addEventListener('change',watchVideos)
watchVideos()

function presentation() {
  const boards = JSON.parse(one('#board-data').textContent)
  const frame = one('#frame')
  const zoom = one('#larger')
  let index
  function setZoom(large, x = .5, y = .5) {
    frame.classList.toggle('large', large)
    zoom.setAttribute('aria-pressed', String(large))
    frame.scrollLeft = large ? frame.scrollWidth*x - frame.clientWidth/2 : 0
    frame.scrollTop = large ? frame.scrollHeight*y - frame.clientHeight/2 : 0
  }
  function show(i) {
    index = i
    const {label, src, video} = boards[i]
    one('#board-title').textContent = label
    one('#board-index').textContent = number(i+1)+' / '+number(boards.length)
    const media = document.createElement(video ? 'video' : 'img')
    if (video) {
      media.setAttribute('aria-label',label)
      media.loop = media.controls = media.playsInline = media.muted = true
    } else {
      media.alt = label
      media.draggable = false
      media.onclick = event => {
        const rect = media.getBoundingClientRect()
        const fit = Math.min(rect.width/media.naturalWidth, rect.height/media.naturalHeight)
        if (fit && isFinite(fit)) setZoom(!frame.classList.contains('large'),
          .5+(event.clientX-rect.left-rect.width/2)/(media.naturalWidth*fit),
          .5+(event.clientY-rect.top-rect.height/2)/(media.naturalHeight*fit))
      }
    }
    setZoom(false)
    zoom.hidden = video
    media.src = src
    frame.replaceChildren(media)
    watchVideos()
  }
  const move = delta => show((index + delta + boards.length) % boards.length)
  navigation(viewer, move)
  swipe(frame, move)
  zoom.onclick = () => setZoom(!frame.classList.contains('large'))
  all('[data-board]').forEach(btn => btn.onclick = () => {
    viewer.showModal()
    show(Number(btn.dataset.board))
  })
  one('#dismiss').onclick = () => viewer.close()
  viewer.onclose = () => {
    frame.replaceChildren()
    watchVideos()
  }
}
if (viewer) presentation()
else {
  showFeatured()
  workIndex()
}
