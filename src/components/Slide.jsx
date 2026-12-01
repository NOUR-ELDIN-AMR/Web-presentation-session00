import { motion } from 'framer-motion'
export default function Slide({ kicker, title, children }) {
  return (
    <div className="slide-body">
      <motion.p className="kicker" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>{kicker}</motion.p>
      <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>{title}</motion.h2>
      <motion.div className="content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>{children}</motion.div>
    </div>
  )
}
