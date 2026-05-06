import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    let cx = 0, cy = 0, rx = 0, ry = 0, raf
    const lerp = (a, b, t) => a + (b - a) * t
    const move = e => { cx = e.clientX; cy = e.clientY; dot.current.style.left = cx + 'px'; dot.current.style.top = cy + 'px' }
    const animate = () => { rx = lerp(rx, cx, 0.12); ry = lerp(ry, cy, 0.12); ring.current.style.left = rx + 'px'; ring.current.style.top = ry + 'px'; raf = requestAnimationFrame(animate) }
    const enter = () => { dot.current.style.width = '20px'; dot.current.style.height = '20px'; dot.current.style.background = '#B85C38'; ring.current.style.width = '54px'; ring.current.style.height = '54px' }
    const leave = () => { dot.current.style.width = '12px'; dot.current.style.height = '12px'; dot.current.style.background = '#C9A84C'; ring.current.style.width = '36px'; ring.current.style.height = '36px' }
    document.addEventListener('mousemove', move)
    document.querySelectorAll('a,button,.stat-card,.cert-card,.exp-card').forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave) })
    raf = requestAnimationFrame(animate)
    return () => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}

