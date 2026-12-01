import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
export default function InteractiveCard({ icon: Icon, title, tag, children }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.button whileHover={{ y: -4 }} className={'card' + (open ? ' open' : '')} onClick={() => setOpen(o => !o)} aria-expanded={open}>
      <Icon size={28} /><h3>{title}</h3><span className="tag">{tag}</span>
      <AnimatePresence>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="more">{children}</motion.div>}</AnimatePresence>
    </motion.button>
  )
}
