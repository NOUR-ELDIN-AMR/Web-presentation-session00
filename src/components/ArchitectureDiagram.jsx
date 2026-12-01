import { Fragment, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
export default function ArchitectureDiagram({ steps }) {
  const [a, setA] = useState(0), [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setA(x => (x + 1) % steps.length), 2000)
    return () => clearInterval(t)
  }, [auto, steps.length])
  return (
    <div>
      <div className="flow">
        {steps.map((s, i) => { const Icon = s.icon; return (
          <Fragment key={s.t}>
            <button className={'node' + (i === a ? ' on' : '')} onClick={() => { setAuto(false); setA(i) }}>
              <Icon size={26} /><b>{s.t}</b>
            </button>
            {i < steps.length - 1 && <span className={'arr' + (i < a ? ' done' : '')}><ChevronRight size={20} /></span>}
          </Fragment>) })}
      </div>
      <motion.p key={a} className="detail" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <strong>{steps[a].t}:</strong> {steps[a].d}
      </motion.p>
      <button className="ghost" onClick={() => setAuto(v => !v)}>{auto ? 'Pause animation' : 'Resume animation'}</button>
    </div>
  )
}
