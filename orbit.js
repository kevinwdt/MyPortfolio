const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let frame
function render() {
  cancelAnimationFrame(frame)
  const {width, height} = canvas.getBoundingClientRect()
  const scale = Math.min(devicePixelRatio, 2)
  canvas.width = width * scale
  canvas.height = height * scale
  ctx.scale(scale, scale)
  ctx.translate(width / 2, height * .47)
  const rx = Math.min(width * .426, 700)
  const ry = Math.min(height * .36, 350)
  const mobile = width < 820
  ctx.rotate(mobile ? -.15 : -.21)
  const xRadius = mobile ? width * .65 : rx
  const yRadius = mobile ? Math.max(245, ry) : ry
  let seed = 74
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  for (let i=0; i<8500; i++) {
    const angle = random() * 2 * Math.PI
    const spread = (random()+random()+random()-1.5)
    const radius = 1 + spread * (.12 + .14 * Math.abs(Math.sin(3*angle)))
    const x = xRadius * radius * Math.cos(angle)
    const y = yRadius * radius * Math.sin(angle)
    ctx.fillStyle = 'rgba(113,160,255,' + (.08+random()*.58) + ')'
    ctx.beginPath()
    ctx.arc(x,y,random()*.99+.18,0,Math.PI*2)
    ctx.fill()
  }
  for(let i=-4; i<=4; i++){
    ctx.beginPath()
    ctx.ellipse(0,0,xRadius+i*4,yRadius-i*3,i*.022,0,Math.PI*2)
    ctx.strokeStyle = i===0 ? '#739affaa' : '#568eff32'
    ctx.lineWidth = i===0 ? 1.2 : .7
    ctx.stroke()
  }
  const base = document.createElement('canvas')
  base.width = canvas.width
  base.height = canvas.height
  base.getContext('2d').drawImage(canvas,0,0)
  function animate(time) {
    ctx.save()
    ctx.resetTransform()
    ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.drawImage(base,0,0)
    ctx.restore()
    for(const phase of [.25,2.75,4.24]){
      const angle = phase + time * .00012
      ctx.save()
      ctx.scale(xRadius,yRadius)
      ctx.beginPath()
      ctx.arc(0,0,1,angle-.35,angle)
      ctx.restore()
      ctx.strokeStyle='#87b3ff'
      ctx.shadowColor='#458dff'
      ctx.shadowBlur=10
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(xRadius*Math.cos(angle), yRadius*Math.sin(angle),3.6,0,Math.PI*2)
      ctx.fillStyle='white'
      ctx.fill()
      ctx.shadowBlur=0
    }
    if(!motion.matches && !document.hidden && canvas.getBoundingClientRect().bottom>0)
      frame=requestAnimationFrame(animate)
  }
  animate(0)
}
new ResizeObserver(render).observe(canvas)
new IntersectionObserver(entries=>{if(entries[0].isIntersecting)render()}).observe(canvas)
motion.addEventListener('change',render)
document.addEventListener('visibilitychange',render)
