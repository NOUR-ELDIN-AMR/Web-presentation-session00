import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize, Sun, Moon } from 'lucide-react'
import slides from './slides/slides.jsx'

export default function App() {
  const [[i, dir], set] = useState([0, 1])
  const [theme, setTheme] = useState('dark')
  const go = useCallback(d => set(([c]) => { const n = Math.min(slides.length - 1, Math.max(0, c + d)); return n === c ? [c, 1] : [n, d] }), [])
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    const h = e => {
      if (e.target.closest('input, textarea, select')) return
      if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); go(1) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [go])
  const fs = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
  const S = slides[i], pad = n => String(n).padStart(2, '0')
  return (
    <div className="app">
      <div className="grid-bg" /><div className="glow g1" /><div className="glow g2" />
      <motion.div className="progress" animate={{ width: `${((i + 1) / slides.length) * 100}%` }} />
      <header className="top"><b>{'</>'} NOUR ELDIN</b>
        <div><button className="icon" aria-label="Toggle theme" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="icon" aria-label="Fullscreen" onClick={fs}><Maximize size={18} /></button></div></header>
      <main className="stage">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.section key={i} className="slide" custom={dir}
            initial={{ opacity: 0, x: dir * 80 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -80 }} transition={{ duration: 0.3 }}>
            <S />
          </motion.section>
        </AnimatePresence>
      </main>
      <footer className="bottom">
        <button className="icon" aria-label="Previous slide" disabled={i === 0} onClick={() => go(-1)}><ChevronLeft /></button>
        <div className="dots">{slides.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} className={n === i ? 'on' : ''} onClick={() => set([n, n > i ? 1 : -1])} />)}</div>
        <span className="count">{pad(i + 1)} / {pad(slides.length)}</span>
        <button className="icon" aria-label="Next slide" disabled={i === slides.length - 1} onClick={() => go(1)}><ChevronRight /></button>
      </footer>
    </div>
  )
}
