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
  const skiff = svg.querySelector('.skiff')
  const wake = Array.from(skiff.querySelector('.boat').children).slice(0,4)
  const poolArt = svg.querySelector('.pool')
  const petals = all('.petal')
  const seedHead = poolArt.querySelector('.seed') || poolArt.querySelector('ellipse')
  const pads = all('.pad').map(node=>[node,node.getAttribute('transform')])
  const light = all('.run')
  const grass = all('.grass')
  const oar = skiff.querySelector('.oar')
  const route = document.createElementNS(svg.namespaceURI,'path')
  route.setAttribute('d',svg.querySelector('.flow').dataset.course)
  const length=route.getTotalLength()
  function distanceAt(y){
    let lo=0,hi=length
    for(let i=0;i<16;i++){
      const mid=(lo+hi)/2
      if(route.getPointAtLength(mid).y<y) lo=mid
      else hi=mid
    }
    return (lo+hi)/2
  }
  const workOffset=Number(svg.querySelector('.flow').dataset.work)
  const routeStart=distanceAt(workOffset-(phone?240:280))
  const routeEnd=length-(phone?32:165)
  const school = svg.querySelector('.school')
  svg.insertBefore(school,pads[0]?.[0] || poolArt)
  school.removeAttribute('transform')
  const model = school.querySelector('.fish')
  // Offsets along and across the current keep the swimmers in loose formation.
  const formation = phone
    ? [[0,0,.049], [48,10,.041], [91,-12,.048], [136,8,.036], [179,-5,.04]]
    : [[0,0,.118], [106,26,.093], [208,-23,.109], [303,19,.083], [397,-13,.095]]
  const swimmers = formation.map(([lag,lane,size],i)=>{
    const body = i ? model.cloneNode(true) : model
    if(i) school.appendChild(body)
    const [tail,,,fin] = body.children
    return {body,tail,fin,lag,lane,size}
  })
  const estuary = svg.querySelector('.delta')
  const make = name=>document.createElementNS(svg.namespaceURI,name)
  const reveal = make('clipPath')
  reveal.id = 'delta-front'
  const front = make('circle')
  front.setAttribute('cx',phone?170:740)
  front.setAttribute('cy','0')
  reveal.appendChild(front)
  estuary.querySelector('defs').appendChild(reveal)
  estuary.setAttribute('clip-path','url(#delta-front)')
  const streams = all('.delta .current')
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
    // Measure all cues in print coordinates so the timeline also works in reverse.
    const u = width/top.width
    const view = h*u, scroll = -top.top*u, origin = top.height*u
    const workY = (index.top-top.top)*u, mouth = (delta.top-top.top)*u
    const flowerY = origin+(phone?10:330)
    const arrival = Math.max(origin*.32,flowerY-view*.68)
    const opened = Math.min(arrival+view*.54,flowerY-view*.115)
    const sail = smooth(scroll/arrival)
    const bloom = smooth((scroll-arrival)/(opened-arrival))
    // Move the current in shallow layers, then let the ocean take over.
    let flowX=0,flowY=0
    if(delta.top>0){
      light.forEach((run,i)=>{
        const phase=time*(.63+.08*i)+i*1.6+scroll/(phone?94:286)
        const depth=unit(scroll/mouth)
        const k=phone?.36:1
        const dx=k*(8*sin(phase)+i*4*depth),dy=k*(10*cos(phase)+depth*(i-1)*62)
        if(i===1){flowX=dx;flowY=dy}
        drift(run,dx,dy)
      })
    }
    if(top.bottom>-40){
      grass.forEach((patch,i)=>{
        const wind=sin(time*1.35+i*.64)+.32*sin(time*2.4+i)
        patch.setAttribute('transform',`skewX(${5*wind+9*sail}) translate(0 ${-sail*(10+3*(i%4))})`)
      })
      banks.forEach(([node,base],i)=>{
        const sway=i===0 ? sin(time*.72+1) : sin(time*.82)
        node.setAttribute('transform',base+' translate('+(phone?4:8)*sway+' 0)')
      })
    }
    if(pool.top > -(phone?230:1100)/u || !seedHead.hasAttribute('transform')){
      const depth=Math.max(-1,Math.min(1,(scroll+view*.5-flowerY)/view))
      pads.forEach(([pad,base],i)=>{
        const dx=sin(time*.63+2*i)*(phone?3:11)
        const dy=(depth*(i?108:67)+cos(time*.7+i)*7)*(phone?.22:1)
        pad.setAttribute('transform',`translate(${dx} ${dy}) ${base} rotate(${depth*(i?-13:17)+3*sin(time*.57+i)})`)
      })
      // Turn the bow downstream. At contact it rests just at the petal tips.
      const x0=phone?341:994, y0=origin*(phone?.689:.808)
      const x1=phone?305:1000, y1=flowerY-(phone?57:205)
      const bend=phone?5:46
      const x=x0+(x1-x0)*sail-bend*sin(PI*sail)
      const heading=Math.atan2(x0-x1+bend*PI*cos(PI*sail),y1-y0)*180/PI
      skiff.setAttribute('transform',`translate(${x} ${y0+(y1-y0)*sail+cos(time*1.6)*(phone?1:4)}) rotate(${180+heading+2*sin(time)}) scale(${phone?.46:1})`)
      const stroke=time*1.26+sail*PI*3
      const drive=1-smooth((sail-.71)/.29)
      const sweep=60+drive*(30+32*cos(stroke))
      const lift=drive*Math.max(0,-sin(stroke))
      oar.setAttribute('transform',`translate(-22 6) rotate(${sweep}) scale(${1-.62*lift} ${1-.13*lift})`)
      wake.forEach((line,i)=>{
        const wave=sin(time*1.9-(i%2)*1.5)
        line.setAttribute('opacity',(.81+.14*wave)*(1-.8*sail))
        line.setAttribute('transform',`translate(0 22) scale(${1+.08*wave} ${(1+.1*wave)*(1-.36*sail)}) translate(0 -22)`)
      })
      const sway=sin(time*.92)
      const flowerX=x1+(phone?38:332)*bloom
      poolArt.setAttribute('transform',`translate(${flowerX+(phone?2:9)*sway} ${flowerY+(phone?0:75)*bloom}) rotate(${-5*(1-bloom)+3*sway}) scale(${phone?.157:.69})`)
      seedHead.setAttribute('transform',`scale(${bloom})`)
      petals.forEach((petal,i)=>{
        const k=smooth((bloom-(i%2)*.14)/.86)
        const breath=sin(time*1.35+i*PI/4)
        // Three outer petals cup the bud. The inner whorl unfolds from its base.
        const folded=1-k
        const angle=-144+45*i
        const cup=i>=3 && i<=5
        const reach=cup ? (i===4?.45:.36) : 0
        const spread=cup ? .27 : 0
        const tilt=(i-4)*19
        petal.parentNode.setAttribute('transform',`translate(0 ${112*folded}) rotate(${tilt*folded+angle*k+2*breath})`)
        petal.setAttribute('transform',`scale(${spread*folded+k} ${reach*folded+k*(1+.016*breath)})`)
      })
    }
    // Follow the same spine used for the water marks, at equal distances along
    // the curve. The tangent gives each fish its own heading through a bend.
    const start = Math.max(opened,workY-view-(phone?235:280))
    const finish = Math.max(start+120,mouth-view*.87)
    const swimEnd=Math.max(start+120,mouth-view*.53)
    const pass=unit((scroll-start)/(swimEnd-start))
    school.style.display = pass>0 && pass<1 ? '' : 'none'
    if(pass>0 && pass<1){
      const lagMax=swimmers[swimmers.length-1].lag
      const lead=routeStart+(routeEnd-routeStart+lagMax)*pass
      swimmers.forEach(({body,tail,fin,lag,lane,size},i)=>{
        const d=Math.max(routeStart,Math.min(routeEnd,lead-lag))
        const beat=time*(3.6+i*.17)+pass*18+i*1.7
        const p=route.getPointAtLength(d)
        const a=route.getPointAtLength(d-(phone?10:34))
        const b=route.getPointAtLength(d+(phone?10:34))
        const angle=Math.atan2(a.x-b.x,b.y-a.y)
        const narrow=phone?1-smooth((p.y-workY+45)/80)*smooth((workY+185-p.y)/65):0
        const offset=(phone?0:18)+(lane+sin(beat*.53)*(phone?2:6))*(1-.78*narrow)
        const x=p.x+offset*cos(angle)+flowX
        const y=p.y+offset*sin(angle)+flowY
        const edge=smooth(Math.min(d-routeStart,routeEnd-d)/(phone?68:158))
        const scale=size*edge*(1-.37*narrow)
        body.setAttribute('transform',`translate(${x} ${y}) rotate(${angle*180/PI+3*sin(beat)}) scale(${scale})`)
        tail.setAttribute('transform',`rotate(${16*sin(beat)} 0 -310)`)
        fin.setAttribute('transform',`rotate(${10*sin(beat+1)} -28 104)`)
      })
    }
    // Uncover the branching banks from upstream to downstream, without moving text.
    const revealStart=phone ? Math.max(finish,mouth-view*.77) : finish
    const tideIn=smooth((scroll-revealStart)/Math.min(view*(phone?.43:.74),delta.height*u*.92))
    front.setAttribute('r',String((phone?920:1260)*tideIn))
    if(delta.top<h+120 && delta.bottom>-320){
      streams.forEach(node=>node.setAttribute('stroke-dashoffset',-time*25-tideIn*160))
    }
    if(sea.top<h){
      const tide=unit((h-sea.top)/Math.min(h,sea.height))
      crests.forEach((node,i)=>{
        const phase=tide*4+time*(1.16+i*.07)-i*1.2
        const k=phone?.55:1
        drift(node,k*28*sin(phase),full-originalHeight+k*(7*cos(phase)+(1-tide)*(3-i)*22))
      })
    }
  }
}

// The blue river is the space underneath the painted banks. Put reflections
// there too, so they disappear naturally behind the shore, boat and petals.
function riverRipples(svg) {
  const make = tag=>document.createElementNS(svg.namespaceURI,tag)
  const layer = make('g')
  layer.id = 'river-ripples'
  layer.setAttribute('fill','none')
  layer.setAttribute('stroke','#b7eff1')
  layer.setAttribute('stroke-linecap','round')
  const flow=svg.querySelector('.flow')
  if(flow) flow.after(layer)
  else svg.prepend(layer)
  const banks = [...svg.querySelectorAll('.bank > path')]
  const delta = svg.querySelector('.delta')
  const shore = delta.querySelector(':scope > path')
  const front = delta.querySelector('#delta-front circle')
  const channels = [...delta.querySelectorAll('path[fill="#033a50"]')]
  // The delta's blue channels are painted on top. Reuse the same rings there.
  const clip = make('clipPath')
  clip.id = 'tidal-channels'
  channels.forEach(path=>clip.append(path.cloneNode()))
  delta.querySelector('defs').append(clip)
  const water = make('g')
  water.setAttribute('clip-path','url(#tidal-channels)')
  const reflection = make('use')
  reflection.setAttribute('href','#river-ripples')
  const inverse = delta.transform.baseVal.consolidate().matrix.inverse()
  reflection.setAttribute('transform',`matrix(${inverse.a} ${inverse.b} ${inverse.c} ${inverse.d} ${inverse.e} ${inverse.f})`)
  water.append(reflection)
  delta.append(water)

  let last, drops=[]
  function splash(event,strong){
    const {clientX:x,clientY:y,timeStamp:now}=event
    if(!strong && last && (now-last.now<76 || Math.hypot(x-last.x,y-last.y)<30)) return
    const point = new DOMPoint(x,y)
    const local = node=>point.matrixTransform(node.getScreenCTM().inverse())
    const p = local(svg)
    if(p.x<0 || p.x>svg.viewBox.baseVal.width || p.y<0 || p.y>svg.viewBox.baseVal.height) return
    if(banks.some(path=>path.isPointInFill(local(path)))) return
    const q = local(delta)
    if(front.isPointInFill(q) && shore.isPointInFill(q) && !channels.some(path=>path.isPointInFill(q))) return
    // A click following a hover at the same spot replaces that ripple.
    if(strong && last && Math.hypot(x-last.x,y-last.y)<12 && now-last.now<220){
      drops.pop()?.group.remove()
    }
    last={x,y,now}
    const group=make('g')
    const unit=1/svg.getScreenCTM().a
    const rings=Array.from({length:strong?3:2},(_,i)=>{
      const ring=make('path')
      // Uneven, overlapping crescent strokes echo the hand-cut sea foam.
      ring.setAttribute('d','M-98 -7 C-94 -60 -34 -94 29 -81 C71 -73 97 -44 100 -12 Q89 -55 45 -70 C-15 -92 -88 -63 -98 -7 M99 2 C95 53 47 88 -7 85 C-50 84 -85 61 -97 23 Q-64 88 9 79 Q76 74 99 2 M-69 -69 Q-34 -99 11 -91 Q-27 -92 -69 -69 M42 83 Q74 72 90 48 Q83 69 42 83')
      ring.setAttribute('fill',i?'#89cbd3':'#dbf5ec')
      ring.setAttribute('stroke','none')
      group.append(ring)
      return ring
    })
    if(drops.length>=9) drops.shift().group.remove()
    drops.push({group,rings,p,unit,birth:performance.now()/1000,radius:strong?94:53})
    layer.append(group)
  }
  function paint(time){
    if(!drops.length) return
    drops=drops.filter(({group,rings,p,unit,birth,radius})=>{
      const age=Math.max(0,time-birth)
      group.setAttribute('transform',`translate(${p.x+unit*4*Math.sin(age*2)} ${p.y+unit*age*15}) scale(${unit})`)
      if(age>1.1+(rings.length-1)*.15){group.remove();return false}
      rings.forEach((ring,i)=>{
        const t=Math.min(1,Math.max(0,(age-i*.15)/1.1))
        const r=3+radius*(1-(1-t)**1.7)
        ring.setAttribute('transform',`rotate(${i*67+9*t}) scale(${r/100})`)
        ring.setAttribute('opacity',Math.min(1,t*16)*(1-t)*.85)
      })
      return true
    })
  }
  return {splash,paint,clear(){layer.replaceChildren();drops=[];last=null}}
}
let ripples
function touchWater(event){
  if(!ripples || !update || paused || !event.isPrimary || event.target.closest('a,button')) return
  ripples.splash(event,event.type==='pointerdown')
}
window.addEventListener('pointermove',touchWater,{passive:true})
window.addEventListener('pointerdown',touchWater,{passive:true})

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const plate = document.createElement('div')
plate.className = 'river-print'
plate.setAttribute('aria-hidden','true')
let source, update, pending, lastFrame, clock = 0, paused = reduced.matches
function tick(now) {
  pending = 0
  if (!update || document.hidden || paused) return
  if (!lastFrame || now-lastFrame >= 1000/60-1) {
    if (lastFrame) clock += Math.min(64,now-lastFrame)/1000
    lastFrame = now
    update(clock)
    ripples?.paint(now/1000)
  }
  pending = requestAnimationFrame(tick)
}
function schedule() {
  if(paused || document.hidden) ripples?.clear()
  cancelAnimationFrame(pending)
  lastFrame = 0
  if (update && !paused && !document.hidden) pending = requestAnimationFrame(tick)
  // Reduced motion restores the complete static print at every scroll position.
  document.body.classList.toggle('has-print', Boolean(update) && !paused)
  plate.hidden = paused
}
document.addEventListener('visibilitychange',schedule)

async function syncPrint() {
  const css = getComputedStyle(document.body).getPropertyValue('--print')
  const path = css.match(/url\(["']?([^"')]+)/)?.[1]
  const url = path ? new URL(path, location.href).href : null
  if (source === url) return schedule()
  source = url
  update = null
  ripples = null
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
    update = paint
    schedule()
    ripples = riverRipples(svg)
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
