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
  const title=work.querySelector('.work-title')
  const track=work.querySelector('.track')
  let previousCard=0,turn=1,heading=1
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

  return time=>{
    const h = document.documentElement.clientHeight
    const [top,pool,index,delta,sea] = [hero,about,work,process,contact].map(el=>el.getBoundingClientRect())
    const full = Math.round((sea.bottom-top.top-galleryDistance)*width/top.width)

    // Measure all cues in print coordinates so the timeline also works in reverse.
    const u = width/top.width
    const view = h*u, scroll = (-top.top-galleryOffset-cameraLag)*u, origin = top.height*u
    const workY = (index.top-top.top)*u, mouth = (delta.top-top.top-galleryDistance)*u
    const flowerY = origin+(phone?39:322)
    const mix=(a,b,t)=>a+(b-a)*t
    const stage=Math.min(3,Math.floor(voyage))
    const t=voyage-stage
    const arc=sin(PI*t)**2
    let subjectX=width/2,subjectY=scroll+view/2
    const sail=smooth(approach/.44)
    const bloom=smooth((approach-.385)/.49)

    // Move the current in shallow layers, then let the ocean take over.
    let flowX=0,flowY=0
    if(delta.top+cameraLag>0){
      light.forEach((run,i)=>{
        const phase=time*(.63+.08*i)+galleryOffset*.003+i*1.6+scroll/(phone?94:286)
        const depth=unit(scroll/mouth)
        const k=phone?.36:1
        const dx=k*(8*sin(phase)+i*4*depth),dy=k*(10*cos(phase)+depth*(i-1)*62)
        if(i===1){flowX=dx;flowY=dy}
        drift(run,dx,dy)
      })
    }
    if(top.bottom+cameraLag>-40){
      grass.forEach((patch,i)=>{
        const wind=sin(time*1.35+i*.64)+.32*sin(time*2.4+i)
        patch.setAttribute('transform',`skewX(${5*wind+4*sail}) translate(0 ${-sail*(3+1.2*(i%4))})`)
      })
      banks.forEach(([node,base],i)=>{
        const sway=(i===0 ? 1 : -1)*(sin(time*.72+i)-sin(PI*sail)*5)
        node.setAttribute('transform',base+' translate('+(phone?1:3)*sway+' 0)')
      })
    }
    if(pool.top+cameraLag > -(phone?230:1100)/u || !seedHead.hasAttribute('transform')){
      const depth=Math.max(-1,Math.min(1,(scroll+view*.5-flowerY)/view))
      pads.forEach(([pad,base],i)=>{
        const dx=sin(time*.63+2*i)*(phone?3:11)+sin(PI*bloom)*(i?1:-1)*(phone?6:26)
        const dy=(depth*(i?47:32)+cos(time*.7+i)*7)*(phone?.22:1)
        pad.setAttribute('transform',`translate(${dx} ${dy}) ${base} rotate(${depth*(i?-13:17)+3*sin(time*.57+i)})`)
      })
      // Turn the bow downstream. At contact it rests just at the petal tips.
      const x0=phone?341:994, y0=origin*(phone?.689:.808)
      const x1=phone?247:904, y1=flowerY-(phone?50:163)
      const bend=phone?-16:26
      const x=x0+(x1-x0)*sail-bend*sin(PI*sail)
      if(stage===0){
        // Hand the focal point from the moving bow to the opening petals.
        const look=smooth((t-.30)/.39)
        subjectX=mix(x,x1+(phone?52:166)*bloom,look)
        subjectY=mix(mix(y0,y1,sail),flowerY+(phone?20:98)*bloom,look)
      }
      const heading=Math.atan2(x0-x1+bend*PI*cos(PI*sail),y1-y0)*180/PI
      skiff.setAttribute('transform',`translate(${x} ${y0+(y1-y0)*sail+cos(time*1.6)*(phone?1:4)}) rotate(${180+heading+2*sin(time)}) scale(${phone?.46:1})`)
      wake.forEach((line,i)=>{
        const wave=sin(time*1.9-(i%2)*1.5)
        line.setAttribute('opacity',(.81+.14*wave)*(1-.8*sail))
        line.setAttribute('transform',`translate(0 22) scale(${1+.08*wave} ${(1+.1*wave)*(1-.36*sail)}) translate(0 -22)`)
      })
      const sway=sin(time*.92)
      const flowerX=x1+(phone?52:166)*bloom
      poolArt.setAttribute('transform',`translate(${flowerX+(phone?2:9)*sway} ${flowerY+(phone?20:98)*bloom}) rotate(${-5*(1-bloom)+3*sway}) scale(${phone?.096:.43})`)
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
    const intoWork=smooth((voyage-1.04)/.88)
    const outOfWork=smooth((voyage-2)/.85)
    const pass=.34*intoWork+.32*cardPosition/4+.34*outOfWork
    school.style.display=voyage>1.04 && voyage<2.9?'':'none'
    if(voyage>1.04 && voyage<2.9){
      const inStream=smooth((voyage-1.49)/.45)*(1-smooth((voyage-2.04)/.66))
      let sumX=0,sumY=0,weight=0
      const movement=cardPosition-previousCard
      if(Math.abs(movement)>.001) turn=movement>0?1:-1
      previousCard=cardPosition
      heading+=(turn-heading)*.23
      // Layout coordinates keep the school on the card arc even as
      // the heading and paper independently enter the viewport.
      const line=title.offsetTop+title.offsetHeight+(track.parentElement.offsetTop-title.offsetTop-title.offsetHeight)/2
      const waterline=workY+line*u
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
        const currentX=p.x+offset*cos(angle)+flowX
        const currentY=p.y+offset*sin(angle)+flowY
        const follow=cardPosition-(i*.018)*turn
        const column=[0,.88,1.12,1.83,2.55][i]
        const spacing=phone?28:84
        const arcX=width*(.80-.15*follow)+(column-1.2)*spacing*heading
        const arcY=waterline+(phone?4:15)*sin(PI*(arcX/width-.5))**2
        const dart=sin(beat*.6)*(phone?2:5)
        const exit=smooth((voyage-2.04)/.66)
        const bend=sin(PI*exit)
        const channelX=mix(currentX,width*(phone?.84:.52)+lane*1.25,smooth(exit*1.65))
        const channelY=mix(currentY,mouth+(phone?36:64)-lag*.38,smooth(exit*1.65))
        const x=mix(channelX,arcX+cos(time*.71+i*.7)*spacing*.21,inStream)-bend*spacing*.52
        const y=mix(channelY,arcY+lane*(phone?.59:.66)+dart,inStream)+bend*view*.13
        const facing=mix(angle*180/PI,heading*90,inStream)-bend*46
        const edge=smooth(Math.min(d-routeStart,routeEnd-d)/(phone?68:158))
        const scale=size*((1-inStream)*edge*(1-.37*narrow)+inStream*(phone?.56:.62))
        sumX+=x*scale
        sumY+=y*scale
        weight+=scale
        body.setAttribute('transform',`translate(${x} ${y}) rotate(${facing+5*sin(beat)}) scale(${scale})`)
        tail.setAttribute('transform',`rotate(${(16+Math.min(15,Math.abs(movement)*130))*sin(beat)} 0 -310)`)
        fin.setAttribute('transform',`rotate(${10*sin(beat+1)} -28 104)`)
      })
      // Track the visible school rather than an arbitrary point in the river.
      if(weight>0){
        const pickup=smooth((voyage-1.12)/.29)
        subjectX=mix(phone?299:1070,sumX/weight,pickup)
        subjectY=mix(flowerY+(phone?20:98),sumY/weight,pickup)
      }
    }
    // Uncover the branching banks from upstream to downstream, without moving text.
    const tideIn=smooth((voyage-2.28)/.65)
    if(stage===2){
      const branch=smooth((t-.44)/.38)
      subjectX=mix(subjectX,width*(phone?.81:.50),branch)
      subjectY=mix(subjectY,mouth+delta.height*u*.34,branch)
    }
    if(stage===3){
      subjectX=width*mix(phone?.76:.52,.42,smooth(t))
      subjectY=mix(mouth+delta.height*u*.57,full-view*.17,smooth(t))
    }
    front.setAttribute('r',String((phone?920:1260)*tideIn))
    if(delta.top+cameraLag<h+120 && delta.bottom+cameraLag>-320){
      streams.forEach(node=>node.setAttribute('stroke-dashoffset',-time*25-tideIn*160))
    }
    if(sea.top+cameraLag<h){
      const tide=unit((h-sea.top-cameraLag)/Math.min(h,sea.height))
      crests.forEach((node,i)=>{
        const phase=tide*4+time*(1.16+i*.07)-i*1.2
        const k=phone?.55:1
        drift(node,k*28*sin(phase),full-originalHeight+k*(7*cos(phase)+(1-tide)*(3-i)*22))
      })
    }

    // Keep the lens on the subject through the bend, then release it
    // before the reader needs to follow text. All values reverse on scroll.
    const gain=[1.18,1.42,.91,.64][stage]*(phone?.78:1)
    const zoom=1+arc*gain
    const bank=[-17,23,-21,13][stage]*arc*(.65+t)*(phone?.57:1)
    const follow=arc*(stage===3?.63:.90)
    const cx=mix(width/2,subjectX,follow)
    const cy=mix(scroll+view/2,subjectY,follow)
    const px=1/u
    const height=Math.ceil(h*1.65+top.width*.52)
    const slice=Math.floor((cy*px-height/2)/128)*128
    const box=[0,slice*u,width,height*u].join(' ')
    if(svg.getAttribute('viewBox')!==box){
      svg.setAttribute('viewBox',box)
      svg.style.height=height+'px'
    }
    const sx=cx*px,sy=cy*px-slice
    svg.style.transformOrigin=sx+'px '+sy+'px'
    svg.style.transform=`translate3d(${top.width/2-sx}px,${h/2-sy}px,0) rotate(${bank}deg) scale(${zoom})`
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
    if(p.x<0 || p.x>svg.viewBox.baseVal.width || p.y<0 || p.y>svg.viewBox.baseVal.y+svg.viewBox.baseVal.height) return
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

let galleryDistance=0, galleryOffset=0, cameraLag=0, approach=0, cardPosition=0, voyage=0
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

// Signed distance from the selected card sets its height and angle.
function projectArc(){
  const catalog=document.querySelector('.catalog')
  const track=catalog.querySelector('.track')
  const cards=Array.from(track.children)
  const controls=catalog.querySelector('.browse')
  const [back,next]=controls.querySelectorAll('button')
  const count=cards.length
  const wrap=d=>d-count*Math.round(d/count)
  let position=0, target=0, frame=0, drag=null, suppress=false, width
  const narrow=matchMedia('(max-width:768px)')
  const stride=()=>narrow.matches?1.105:1.17
  narrow.addEventListener('change',render)
  function render(){
    cardPosition=position
    cards.forEach((card,i)=>{
      const d=wrap(i-position)
      card.style.setProperty('--drift', (reduced.matches?0:Math.max(-1,Math.min(1,d))*3.8)+'%')
      const tilt=d*(narrow.matches?7:11)
      card.style.transform=`translate(${d*stride()*100}%,${d*d*11}%) rotate(${tilt}deg)`
    })
  }
  function select(){
    const active=target
    back.disabled=active===0
    next.disabled=active===count-1
    cards.forEach((card,i)=>{
      card.classList.toggle('selected',i===active)
      const link=card.querySelector('a')
      link.tabIndex=i===active?0:-1
      link.setAttribute('aria-label','View case study: '+card.querySelector('h2').textContent)
    })
    controls.querySelector('span').textContent=cards[active].querySelector('h2').textContent
  }
  // Follow the scroll position with time-based damping, independent of frame rate.
  let destination=0,previous=0
  function follow(now){
    const dt=Math.min(64,Math.max(1,now-previous))
    previous=now
    position+=(destination-position)*(1-Math.exp(-dt/106))
    if(Math.abs(position-destination)<.001) position=destination
    if(Math.round(position)!==target){
      target=Math.round(position)
      select()
    }
    render()
    frame=position===destination?0:requestAnimationFrame(follow)
  }
  function glide(to,instant=false){
    destination=to
    if(instant || reduced.matches){
      cancelAnimationFrame(frame)
      frame=0
      position=target=Math.round(to)
      select()
      render()
    }else if(!frame){
      previous=performance.now()
      frame=requestAnimationFrame(follow)
    }
  }
  back.onclick=()=>go(target-1)
  next.onclick=()=>go(target+1)
  catalog.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft' && e.key!=='ArrowRight') return
    e.preventDefault()
    go(target+(e.key==='ArrowLeft'?-1:1))
    if(track.contains(e.target)) cards[Math.round(destination)].querySelector('a').focus({preventScroll:true})
  })
  track.addEventListener('dragstart',e=>e.preventDefault())
  track.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return
    suppress=false
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,time:e.timeStamp,speed:0,active:false}
    width=cards[0].offsetWidth*stride()
  })
  track.addEventListener('pointermove',e=>{
    if(!drag || drag.id!==e.pointerId) return
    const dx=e.clientX-drag.x
    if(!drag.active){
      if(Math.abs(e.clientY-drag.y)>7 && Math.abs(dx)<Math.abs(e.clientY-drag.y)){drag=null;return}
      if(Math.abs(dx)<7 || Math.abs(dx)<Math.abs(e.clientY-drag.y)) return
      clearTimeout(rest)
      drag.active=true
      drag.origin=position
      cancelAnimationFrame(frame)
      frame=0
      track.setPointerCapture(e.pointerId)
      track.classList.add('dragging')
    }
    const velocity=(drag.last-e.clientX)/width/Math.max(8,e.timeStamp-drag.time)
    drag.speed=.4*drag.speed+.6*velocity
    drag.last=e.clientX
    drag.time=e.timeStamp
    position=Math.min(count-1,Math.max(0,drag.origin-dx/width))
    render()
  })
  function release(e){
    if(!drag || drag.id!==e.pointerId) return
    if(drag.active){
      suppress=true
      track.classList.remove('dragging')
      const speed=e.type==='pointerup' && e.timeStamp-drag.time<100?drag.speed:0
      go(position+Math.max(-1,Math.min(1,speed*145)))
    }
    drag=null
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture']) track.addEventListener(event,release)
  track.addEventListener('click',e=>{
    if(suppress && e.detail){e.preventDefault();return}
    const card=e.target.closest('article')
    if(!card || card.classList.contains('selected')) return
    e.preventDefault()
    go(cards.indexOf(card),true)
  })
  track.addEventListener('focusin',e=>{
    const i=cards.indexOf(e.target.closest('article'))
    if(i>=0 && i!==Math.round(destination)) go(i,true)
  })
  catalog.classList.add('ready')
  controls.hidden=false
  // Map native scroll distance to five stops. The extra distance is consumed
  // by the sticky gallery, keeping the SVG and downstream sections aligned.
  const work=document.querySelector('#work')
  const pin=document.createElement('div')
  pin.className='work-pin'
  pin.append(...work.children)
  work.append(pin)
  // Native snap stops keep fast flings from skipping over the project strip.
  const stops=cards.map(()=>{
    const stop=document.createElement('i')
    stop.className='project-stop'
    stop.setAttribute('aria-hidden','true')
    work.append(stop)
    return stop
  })
  let startY=0,step=0,rest,viewportWidth=0,viewportHeight=0,pinned=false
  const viewport=()=>parseFloat(getComputedStyle(pin,'::before').height) || document.documentElement.clientHeight
  function measure(){
    // The small viewport stays stable as the browser toolbar slides away.
    const h=viewport()
    const w=pin.offsetWidth
    const keep=pinned && (w!==viewportWidth || h!==viewportHeight)
    viewportWidth=w
    viewportHeight=h
    const top=(h-pin.offsetHeight)/2
    step=Math.round(Math.min(520,Math.max(310,h*.55)))
    startY=work.getBoundingClientRect().top+scrollY-top
    galleryDistance=step*(count-1)
    stops.forEach((stop,i)=>stop.style.top=(i*step-top)+'px')
    pin.style.top=top+'px'
    work.style.scrollMarginTop=top+'px'
    work.style.setProperty('--travel',galleryDistance+'px')
    if(keep) window.scrollTo(0,startY+target*step)
    syncGallery(true)
  }
  function syncGallery(reset=false){
    if(!reset && pin.offsetWidth!==viewportWidth) return
    pinned=scrollY>=startY-2 && scrollY<=startY+galleryDistance+2
    const advance=Math.min(galleryDistance,Math.max(0,scrollY-startY))
    if(!reset && advance===galleryOffset) return
    galleryOffset=advance
    document.body.style.setProperty('--river-shift',advance+'px')
    if(drag?.active) return
    clearTimeout(rest)
    const progress=advance/step
    const index=Math.floor(progress)
    // Leave a short reading interval on either side of each card.
    const t=Math.min(1,Math.max(0,(progress-index-.17)/.66))
    glide(index+t*t*(3-2*t),reset)
    if(t>0 && t<1) rest=setTimeout(()=>glide(Math.round(progress)),180)
  }
  function go(index,direct=false){
    clearTimeout(rest)
    const i=Math.max(0,Math.min(count-1,direct?index:target+Math.sign(Math.round(index)-target)))
    window.scrollTo(0,startY+i*step)
    glide(i)
  }
  window.addEventListener('scroll',()=>syncGallery(),{passive:true})
  riverScenes(stops)
  window.addEventListener('pageshow',measure)
  new ResizeObserver(measure).observe(pin)
  window.addEventListener('resize',()=>{
    if(pin.offsetWidth!==viewportWidth || viewport()!==viewportHeight) measure()
  })
  document.fonts.ready.then(measure)
  measure()
}
// The print keeps travelling while the foreground changes at each bend.
// Read the original section rectangles, never a transformed text rectangle.
function riverScenes(stops){
  const sections=['top','about','work','process','contact'].map(id=>document.getElementById(id))
  const groups=sections.map((section,i)=>({
    section,
    nodes:Array.from(i===2?section.querySelector('.work-pin').children:section.children)
  }))
  // Text and river share a single softly damped scroll position.
  let frame=0,lastTime=0,eye=null,speed=0
  const clamp=v=>Math.min(1,Math.max(0,v))
  const ease=v=>clamp(v)**2*(3-2*clamp(v))
  function paint(now){
    frame=0
    const h=document.documentElement.clientHeight
    const boxes=sections.map(node=>node.getBoundingClientRect())
    // Normalize each crossing against its two real resting positions.
    // The opening is top-aligned and the ocean rests at the document end.
    const ranges=boxes.map(({top,bottom,height},i)=>{
      if(i===2) return [stops[0].getBoundingClientRect().top,stops.at(-1).getBoundingClientRect().top]
      if(height>=h) return [top,bottom-h]
      const center=i===0?top:i===4?bottom-h:top+(height-h)/2
      return [center,center]
    })
    const w=boxes[0].width
    const phone=w<=768
    const y=-boxes[0].top-galleryOffset
    // Critically damped tracking keeps the path continuous across wheel
    // pulses, inertial swipes, short reversals and the pinned project strip.
    const dt=Math.max(0,(now-lastTime)/1000)
    lastTime=now
    if(eye===null || Math.abs(y-eye)>1.6*h){eye=y;speed=0}
    const rate=phone?7.6:6.2
    const decay=Math.exp(-rate*dt)
    const offset=eye-y
    const impulse=speed+rate*offset
    const limit=dt*Math.min(h*1.28,w*1.66)
    eye+=Math.max(-limit,Math.min(limit,y+(offset+impulse*dt)*decay-eye))
    speed=(speed-rate*impulse*dt)*decay
    if(Math.abs(eye-y)<.45 && Math.abs(speed)<4){eye=y;speed=0}
    else frame=requestAnimationFrame(paint)
    cameraLag=y-eye
    voyage=0
    for(let i=1;i<ranges.length;i++){
      const span=Math.max(1,ranges[i][0]-ranges[i-1][1])
      voyage+=clamp(1-(ranges[i][0]+cameraLag)/span)
    }
    approach=clamp(voyage)
    groups.forEach(({nodes},i)=>{
      const [start,end]=ranges[i]
      const enter=i>0?Math.max(0,start+cameraLag):0
      const leave=i<4?Math.max(0,-end-cameraLag):0
      const span=enter?start-ranges[i-1][1]:leave?ranges[i+1][0]-end:h
      const ratio=clamp((enter+leave)/Math.max(1,span))
      const dir=enter?1:-1
      // Let the content drift downstream with its illustration.
      const lock=i===2?Math.max(start,Math.min(0,end)):enter?start:leave?end:0
      nodes.forEach((node,j)=>{
        const lag=dir===1?Math.min(3,j)*.017:0
        const k=ease((ratio+lag-.055)/(i===1 && enter?.36:.31))
        const shift=k===1?0:-lock*.94+cameraLag*.06
        if(node._motion===k && node._shift===shift) return
        node._motion=k
        node._shift=shift
        node.style.opacity=k?String(1-k):''
        node.style.transform=shift?'translate3d('+((i===1 && enter)?-k*28:0)+'px,'+shift+'px,0)':''
        node.style.pointerEvents=k>.85?'none':''
      })
    })

  }
  function refresh(){
    if(!reduced.matches && !frame){
      lastTime=performance.now()
      frame=requestAnimationFrame(paint)
    }
  }
  function motion(){
    cancelAnimationFrame(frame)
    frame=0
    eye=null
    speed=cameraLag=approach=voyage=0
    if(!reduced.matches) return paint(performance.now())
    groups.forEach(({nodes})=>nodes.forEach(node=>{
      node.style.opacity=node.style.transform=node.style.pointerEvents=''
      delete node._motion
    }))
  }
  reduced.addEventListener('change',motion)
  window.addEventListener('scroll',refresh,{passive:true})
  window.addEventListener('resize',()=>{eye=null;refresh()})
  document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')) eye=null})
  new MutationObserver(refresh).observe(plate,{childList:true})
  window.addEventListener('pageshow',refresh)
  new ResizeObserver(refresh).observe(document.body)
  document.body.classList.add('river-scenes')
  motion()

  // Wheel gestures move one chapter or project. Tall chapters retain their
  // native reading range. Touch and keyboard use the same CSS snap points.
  let last=0,sign=0,until=0
  window.addEventListener('wheel',e=>{
    if(!e.cancelable || e.ctrlKey || reduced.matches || !e.deltaY || Math.abs(e.deltaX)>Math.abs(e.deltaY)) return
    const dir=Math.sign(e.deltaY),now=performance.now()
    const momentum=dir===sign && now-last<155 && now<until+380
    last=now
    if(dir===sign && (now<until || momentum)){e.preventDefault();return}
    sign=dir
    until=0
    const h=document.documentElement.clientHeight
    const bottom=document.documentElement.scrollHeight-h
    const points=[]
    for(const section of sections){
      if(section.id==='work'){
        for(const stop of stops) points.push(scrollY+stop.getBoundingClientRect().top)
        continue
      }
      const box=section.getBoundingClientRect()
      if(box.height>h+2){
        if(dir>0 && box.top<=2 && box.bottom>h+2 || dir<0 && box.bottom>=h-2 && box.top< -2) return
        points.push(scrollY+box.top,scrollY+box.bottom-h)
      }else points.push(section.id==='top'?0:section.id==='contact'?bottom:scrollY+box.top+(box.height-h)/2)
    }
    const next=(dir>0?points:points.reverse()).find(y=>(y-scrollY)*dir>2)
    if(next===undefined || Math.abs(next-scrollY)<30) return
    e.preventDefault()
    until=now+(Math.abs(next-scrollY)<h*.61?760:1300)
    window.scrollTo({top:next,behavior:'smooth'})
  },{passive:false})
}
projectArc()
