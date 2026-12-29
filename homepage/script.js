const copy = document.getElementById('copy')
const address = document.querySelector('.email')

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim())
    copy.textContent = 'Copied!'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = 'Email selected'
  }
})

// The ink stays put. Only the carved details respond to native scroll.
function preparePrint(svg) {
  const width = svg.viewBox.baseVal.width
  const phone = width === 390
  const all = selector => Array.from(svg.querySelectorAll(selector))
  const uses = id => all('use[href="#' + id + '"]')
  const flower = uses('lotus').at(-1)
  const petals = uses('petal').filter(node => node.closest('#lotus'))
  const rings = uses('rings').at(-1)
  const boat = uses('boat')[0]
  const fish = [...uses('fish0'), ...uses('fish1')]
  const currents = all('path[stroke-dasharray]')
  const branches = currents.filter(path => path.parentNode === svg)
  const stream = currents.filter(path => path.parentNode !== svg)
  // Spray dots share a local coordinate system with their own wave crest.
  const crests = [...new Set(all('svg > g > g > ellipse').map(node => node.parentNode))]
    .map(node => [node, node.getAttribute('transform')])
  const areas = ['top', 'about', 'work', 'process', 'contact'].map(id => document.getElementById(id))
  const ease = x => Math.max(0, Math.min(1, x))
  const smooth = x => { const t = ease(x); return t*t*(3-2*t) }
  const move = (node, value) => node.setAttribute('transform', value)
  let last = []
  return () => {
    const height = document.documentElement.clientHeight
    const [hero, about, work, delta, ocean] = areas.map(el => el.getBoundingClientRect())
    const flow = ease(-hero.top / hero.height)
    const bloom = smooth((height - about.top) / Math.min(height * .78, about.height))
    const swim = ease((height - work.top) / (height + work.height))
    const split = ease((height - delta.top) / (height + delta.height))
    const tide = ease((height - ocean.top) / Math.min(height, ocean.height))
    if (flow !== last[0]) {
      move(boat, 'translate(' + 27*flow + ' ' + 63*flow + ') rotate(' + 9*flow + ')')
      stream.forEach((path,i) => {
        path.setAttribute('stroke-dashoffset', -flow * (85 + i*7))
      })
    }
    if (bloom !== last[1]) {
      // Each petal points up in its own rotated frame. Open the outer whorl first.
      petals.forEach((petal,i) => {
        const layer = i < 11 ? 0 : i < 20 ? 1 : 2
        const open = smooth((bloom - layer*.105) / .79)
        move(petal, 'rotate(' + (1-open)*12 + ') scale(' + (.36+.64*open) + ' ' + (.46+.54*open) + ')')
      })
      const drift = smooth((bloom-.16)/.84)
      const x = phone ? drift * 477 : -146 + 165*drift
      const y = phone ? -65*drift : -38*Math.sin(Math.PI*bloom)
      move(flower, 'translate(' + x + ' ' + y + ') rotate(' + (-12+18*bloom) + ')')
      move(rings, 'scale(' + (.72+.39*bloom) + ') rotate(' + 18*bloom + ')')
    }
    if (swim !== last[2]) {
      fish.forEach((node,i) => {
        const phase = swim*18 + i*2.4
        const distance = (swim-.5)*(phone ? 48 : 112)*(1+(i%4)*.12)
        move(node, 'translate(' + 5*Math.sin(phase) + ' ' + distance + ') rotate(' + 6*Math.cos(phase) + ' 0 30)')
      })
    }
    if (split !== last[3]) {
      branches
        .forEach((path,i) => path.setAttribute('stroke-dashoffset', -split*(140+i*4)))
    }
    if (tide !== last[4]) {
      crests.forEach(([node,base],i) => {
        const phase = tide*5 - i*.93
        move(node, base + ' translate(' + (13*Math.sin(phase)-6) + ' ' + (14*Math.cos(phase)) + ')')
      })
    }
    last = [flow,bloom,swim,split,tide]
  }
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const plate = document.createElement('div')
plate.className = 'river-print'
plate.setAttribute('aria-hidden','true')
let source, update, pending
function queuePaint() {
  if (pending || !update) return
  pending = requestAnimationFrame(() => {
    pending = 0
    update?.()
  })
}

async function syncPrint() {
  const css = getComputedStyle(document.body).getPropertyValue('--print')
  const path = css.match(/url\(["']?([^"')]+)/)?.[1]
  const url = !reduced.matches && path ? new URL(path, location.href).href : null
  if (source === url) return queuePaint()
  source = url
  update = null
  document.body.classList.remove('has-print')
  plate.remove()
  if (!url || new URL(url).origin !== location.origin) return
  try {
    const response = await fetch(url)
    if (!response.ok) return
    const data = await response.text()
    if (source !== url) return
    const svg = new DOMParser().parseFromString(data, 'image/svg+xml').documentElement
    if (svg.localName !== 'svg') return
    const paint = preparePrint(svg)
    paint()
    plate.replaceChildren(svg)
    document.body.prepend(plate)
    document.body.classList.add('has-print')
    update = paint
  } catch {
    // Slow or unavailable artwork leaves the static CSS print intact.
  }
}
window.addEventListener('scroll', queuePaint, {passive:true})
window.addEventListener('resize', syncPrint)
window.addEventListener('pageshow', syncPrint)
reduced.addEventListener('change', syncPrint)
syncPrint()
