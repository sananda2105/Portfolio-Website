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
  const wake = Array.from(boat.children).slice(0,4)
  const lotus = svg.querySelector('.lotus')
  const petals = all('.petal')
  const fish = svg.querySelector('.fish')
  const seedHead = lotus.querySelector('ellipse')
  const [tail,,,fin] = fish.children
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
      const current=sin(time*.82)
      banks.forEach(([node,base],i)=>{
        const sway=i===0 ? sin(time*.72+1) : current
        node.setAttribute('transform',base+' translate('+(phone?4:8)*sway+' 0)')
      })
      // Move along the canoe's local heading and fan the wake out behind it.
      const travel=(phone?38:65)*sin(time*.76)+(phone?24:56)*flow
      drift(boat,5*sin(time*1.25),-travel,5*sin(time*1.21))
      wake.forEach((line,i)=>{
        const wave=sin(time*2.7-(i%2)*1.5)
        line.setAttribute('transform',`translate(0 20) scale(${1+.24*wave} ${1+.19*wave}) translate(0 -20)`)
      })
    }
    if(pool.top<h+300 && pool.bottom>-260){
      // Begin on the first scroll if the flower is already visible on load.
      const start=Math.max(0,top.height-h)
      const duration=Math.min(top.height*.66,h*.84)
      const progress=smooth((-top.top-start)/duration)
      // Translate in page units even inside the small phone artwork.
      const travel=(phone?125/.225:351)*(1-progress)
      const sway=sin(time*.92)
      drift(lotus,-travel+11*sway,11*cos(time*.96),-20*(1-progress)+3*sway)
      const centre=.34+.66*progress
      seedHead.setAttribute('transform',`scale(${centre})`)
      petals.forEach((petal,i)=>{
        const k=smooth((progress-(i%2)*.1)/.9)
        const breath=sin(time*1.35+i*PI/4)
        petal.setAttribute('transform',`rotate(${23*(1-k)+2.1*breath}) scale(${.24+.76*k} ${.31+.69*k+.016*breath})`)
      })
    }
    if(index.top<h+150 && index.bottom>-140){
      const swim=unit((h-index.top)/(h+index.height))
      const beat=time*2.35+swim*6
      drift(fish,12*sin(beat*.5), (swim-.5)*178+41*sin(time*.82),3.5*sin(beat-.8))
      tail.setAttribute('transform',`rotate(${13*sin(beat)} 0 -310)`)
      fin.setAttribute('transform',`rotate(${9*sin(beat+1)} -28 104)`)
    }
    if(delta.top<h+120 && delta.bottom>-320){
      streams.forEach((node,i)=>node.setAttribute('stroke-dashoffset',-time*(25+i*.75)-unit((h-delta.top)/(h+delta.height))*160))
      islands.forEach((node,i)=>drift(node,(phone?5:9)*sin(time*.94+i),9*cos(time*.81+i)))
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
let source, update, pending, lastFrame, clock = 0, paused = reduced.matches
function tick(now) {
  pending = 0
  if (!update || document.hidden || paused) return
  if (!lastFrame || now-lastFrame >= 1000/60-1) {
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
  const url = path ? new URL(path, location.href).href : null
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
    if (!paused) paint(clock)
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
reduced.addEventListener('change', () => {
  paused = reduced.matches
  schedule()
})
syncPrint()
