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
  const [hero,about,work,process,contact] = ['top','about','work','process','contact'].map(id=>document.getElementById(id))
  const banks = all('.bank').map(node=>[node,node.getAttribute('transform')])
  const boat = svg.querySelector('.boat')
  const lotus = svg.querySelector('.lotus')
  const petals = all('.petal')
  const fish = svg.querySelector('.fish')
  const streams = all('.delta path[stroke-dasharray]')
  const islands = all('.delta path:not([stroke-dasharray])')
  const crests = all('.swell')
  const {sin,cos,PI} = Math
  const unit = x=>Math.min(1,Math.max(0,x))
  const smooth = x=>unit(x)**2*(3-2*unit(x))
  const drift = (node,x,y,a=0)=>node.setAttribute('transform',`translate(${x} ${y}) rotate(${a})`)
  // Align the waterline to the document even when text wraps differently.
  const originalHeight = svg.viewBox.baseVal.height
  let lastHeight = originalHeight
  return time=>{
    const h = document.documentElement.clientHeight
    const [top,pool,index,delta,sea] = [hero,about,work,process,contact].map(el=>el.getBoundingClientRect())
    const full = Math.round((sea.bottom-top.top)*width/top.width)
    if(full !== lastHeight){
      svg.setAttribute('viewBox',`0 0 ${width} ${full}`)
      lastHeight = full
    }
    if(top.bottom>-120){
      const flow = unit(-top.top/top.height)
      banks.forEach(([node,base],i)=>{
        node.setAttribute('transform',base+' translate('+(phone?2:6)*sin(time*.5+i)+' 0)')
      })
      drift(boat,4*sin(time*.56),11*sin(time*.72)-flow*(phone?24:65),3*sin(time*.81))
    }
    if(pool.top<h+300 && pool.bottom>-260){
      const progress=smooth((h-pool.top+100)/Math.min(h*.78,pool.height))
      const right=phone?42:92
      drift(lotus,-right*(1-progress)+4*sin(time*.58),6*cos(time*.61),-12*(1-progress)+1.6*sin(time*.5))
      petals.forEach((petal,i)=>{
        const k=smooth((progress-i*.018)/.86)
        petal.setAttribute('transform',`rotate(${8*(1-k)+1.2*sin(time*.8+i*PI/4)}) scale(${.44+.56*k} ${.61+.39*k})`)
      })
    }
    if(index.top<h+150 && index.bottom>-140){
      const swim=unit((h-index.top)/(h+index.height))
      drift(fish,9*sin(time*.53), (swim-.5)*108+19*sin(time*.62),3*cos(time*.72))
    }
    if(delta.top<h+120 && delta.bottom>-320){
      streams.forEach((node,i)=>node.setAttribute('stroke-dashoffset',-time*(13+i*.75)-unit((h-delta.top)/(h+delta.height))*160))
      islands.forEach((node,i)=>drift(node,3*sin(time*.58+i),4*cos(time*.5+i)))
    }
    if(sea.top<h){
      const tide=unit((h-sea.top)/Math.min(h,sea.height))
      crests.forEach((node,i)=>{
        const phase=tide*4+time*(1.16+i*.07)-i*1.2
        const k=phone?.55:1
        drift(node,k*28*sin(phase),full-originalHeight+k*7*cos(phase))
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
