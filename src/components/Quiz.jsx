import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
const Q = [
  { q: 'Which HTML tag creates a clickable link?', o: ['<link>', '<a>', '<href>', '<url>'], a: 1, e: '<a href="..."> is the anchor tag.' },
  { q: 'Which CSS property turns on Flexbox?', o: ['display: flex', 'flex: on', 'layout: flex', 'position: flex'], a: 0, e: 'display: flex makes a flex container.' },
  { q: 'What does this log?  console.log(typeof [])', o: ['"array"', '"list"', '"object"', '"undefined"'], a: 2, e: 'Arrays are objects in JavaScript.' },
  { q: 'Which HTTP method is normally used to create data?', o: ['GET', 'POST', 'FETCH', 'PEEK'], a: 1, e: 'POST sends new data to the server.' },
  { q: 'In React, what holds data that changes over time?', o: ['props', 'state', 'CSS', 'the DOM only'], a: 1, e: 'useState stores changing values.' },
]
export default function Quiz() {
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState(0)
  const done = i >= Q.length
  if (done) return (
    <div className="quiz center"><h3 className="big">{score} / {Q.length}</h3>
      <p>{score === Q.length ? 'Perfect. You think like a developer!' : 'Nice work. Try again to beat your score.'}</p>
      <button className="cta" onClick={() => { setI(0); setPick(null); setScore(0) }}>Restart</button></div>)
  const q = Q[i]
  const choose = n => { if (pick !== null) return; setPick(n); if (n === q.a) setScore(s => s + 1) }
  return (
    <div className="quiz">
      <div className="qhead"><span>Question {i + 1} / {Q.length}</span><span>Score: {score}</span></div>
      <div className="bar"><motion.div animate={{ width: `${(i / Q.length) * 100}%` }} /></div>
      <h3>{q.q}</h3>
      <div className="opts">
        {q.o.map((t, n) => (
          <button key={n} disabled={pick !== null} onClick={() => choose(n)}
            className={'opt' + (pick !== null ? (n === q.a ? ' right' : n === pick ? ' wrong' : '') : '')}>
            <code>{t}</code>{pick !== null && n === q.a && <Check size={18} />}{pick === n && n !== q.a && <X size={18} />}
          </button>))}
      </div>
      {pick !== null && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fb">
        {pick === q.a ? 'Correct! ' : 'Not quite. '}{q.e}
        <button className="cta" onClick={() => { setI(i + 1); setPick(null) }}>{i + 1 === Q.length ? 'See score' : 'Next question'}</button></motion.div>}
    </div>
  )
}
