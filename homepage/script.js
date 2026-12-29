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

// Scroll sets the journey along the river. A separate clock keeps the scene alive.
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
  const crests = all('.swell')
  const pads = [...uses('pad'), ...uses('bud'), ...uses('lotus').slice(0,-1)]
  const ripples = uses('rings')
  const plants = all('use[href^="#grass"],use[href="#reed"]').map(node => {
    const group = node.parentNode
    const outer = group.parentNode === svg ? group : group.parentNode
    const [x,y] = outer.getAttribute('transform').match(/-?[\d.]+/g).map(Number)
    return {node, y, side:x < width/2 ? 1 : -1, reed:node.getAttribute('href') === '#reed'}
  })
  const shore = all('svg > path[stroke]:not([stroke-dasharray])').map(node => ({
    node, y:Number(node.getAttribute('d').split(' ')[1].split('L')[0])
  }))
  const areas = ['top','about','work','process','contact'].map(id => document.getElementById(id))
  const ease = x => Math.max(0, Math.min(1, x))
  const smooth = x => { const t = ease(x); return t*t*(3-2*t) }
  const {sin,cos,PI} = Math
  const move = (node, value) => node.setAttribute('transform', value)
  const drift = (node,x,y,a=0) => move(node,`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(2)})`)
  let previousBloom
  return time => {
    const height = document.documentElement.clientHeight
    const [hero, about, work, delta, ocean] = areas.map(el => el.getBoundingClientRect())
    const flow = ease(-hero.top / hero.height)
    const bloom = smooth((height - about.top) / Math.min(height * .78, about.height))
    const swim = ease((height - work.top) / (height + work.height))
    const split = ease((height - delta.top) / (height + delta.height))
    const tide = ease((height - ocean.top) / Math.min(height, ocean.height))
    const scale = hero.width / width
    const visible = y => y*scale + hero.top > -220 && y*scale + hero.top < height+220

    // Pass a gust along each bank, with reeds bending from their roots.
    plants.forEach(({node,y,side,reed},i) => {
      if (!visible(y)) return
      const gust = time*1.45-y*.009+side
      const angle = (reed ? 5 : 7)*sin(gust) + 2*sin(time*2.1+i*.7)
      move(node, 'rotate('+angle.toFixed(2)+')')
    })
    shore.forEach(({node,y},i) => {
      if (visible(y)) drift(node,(phone?1.4:4)*sin(time*1.4+i*.7),5*cos(time+i*.8))
    })
    if (hero.bottom > -200) {
      drift(boat,27*flow + 7*sin(time*1.35),63*flow + 17*sin(time*.85),9*flow + 5*sin(time*1.5))
      stream.forEach((path,i) => path.setAttribute('stroke-dashoffset', -flow*(85+i*7)-time*(23+i*1.3)))
    }
    if (about.top < height+290 && about.bottom > -180) {
      if (bloom !== previousBloom) {
        petals.forEach((petal,i) => {
          const layer = i < 11 ? 0 : i < 20 ? 1 : 2
          const open = smooth((bloom-layer*.105)/.79)
          move(petal,`rotate(${(1-open)*12}) scale(${.36+.64*open} ${.46+.54*open})`)
        })
        previousBloom = bloom
      }
      const travel = smooth((bloom-.16)/.84)
      const x = phone ? travel*477 : -146+165*travel
      const y = phone ? -65*travel : -38*sin(PI*bloom)
      drift(flower,x+8*sin(time*.88),y+7*cos(time*1.12),-12+18*bloom+4*sin(time*.73))
      pads.forEach((node,i) => drift(node,6*sin(time+i),7*cos(time*.91+i),6*sin(time*.83+i)))
      ripples.forEach((node,i) => {
        const radius = (node===rings ? .72+.39*bloom : 1)+.084*sin(time*1.46+i)
        move(node,`scale(${radius}) rotate(${time*(i%2?4:-3)})`)
      })
    }
    if (work.top < height+210 && work.bottom > -190) {
      fish.forEach((node,i) => {
        const phase = swim*18 + i*2.4 + time*(2.4 + i%3*.26)
        const glide = (swim-.5)*(phone?48:112)*(1+(i%4)*.12)
        const distance = glide + (phone?23:38)*sin(time*(.78+i%5*.055)+i*1.4)
        move(node,`translate(${6*sin(phase)} ${distance}) rotate(${8*cos(phase)} 0 30)`)
      })
    }
    if (delta.top < height+170 && delta.bottom > -400) {
      branches.forEach((path,i) => path.setAttribute('stroke-dashoffset', -split*(140+i*4)-time*(19+i*.87)))
    }
    if (ocean.top < height) {
      crests.forEach((node,i) => {
        const phase = tide*4+time*(1.16+i*.07)-i*1.2
        const k = phone ? .55 : 1
        drift(node,k*28*sin(phase),k*7*cos(phase))
      })
    }
  }
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const plate = document.createElement('div')
plate.className = 'river-print'
plate.setAttribute('aria-hidden','true')
const toggle = document.createElement('button')
toggle.className = 'motion'
toggle.type = 'button'
toggle.hidden = true
document.querySelector('header').append(toggle)
let source, update, pending, lastFrame, clock = 0, paused = false
function tick(now) {
  pending = 0
  if (!update || document.hidden || paused) return
  if (!lastFrame || now-lastFrame >= 1000/30-1) {
    if (lastFrame) clock += Math.min(64,now-lastFrame)/1000
    lastFrame = now
    update(clock)
  }
  pending = requestAnimationFrame(tick)
}
function schedule() {
  cancelAnimationFrame(pending)
  lastFrame = 0
  if (update && !paused && !document.hidden) pending = requestAnimationFrame(tick)
  toggle.hidden = !update
  toggle.title = paused ? 'Play background motion' : 'Pause background motion'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.classList.toggle('paused',paused)
}
toggle.addEventListener('click', () => {
  paused = !paused
  schedule()
})
document.addEventListener('visibilitychange',schedule)

async function syncPrint() {
  const css = getComputedStyle(document.body).getPropertyValue('--print')
  const path = css.match(/url\(["']?([^"')]+)/)?.[1]
  const url = !reduced.matches && path ? new URL(path, location.href).href : null
  if (source === url) return schedule()
  source = url
  update = null
  schedule()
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
    paint(clock)
    plate.replaceChildren(svg)
    document.body.prepend(plate)
    document.body.classList.add('has-print')
    update = paint
    schedule()
  } catch {
    // Slow or unavailable artwork leaves the static CSS print intact.
  }
}
window.addEventListener('resize', syncPrint)
window.addEventListener('pageshow', syncPrint)
reduced.addEventListener('change', syncPrint)
syncPrint()
