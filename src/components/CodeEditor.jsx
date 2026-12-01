const RE = /(\/\/.*|<!--.*?-->)|("[^"]*"|'[^']*'|`[^`]*`)|(<\/?[a-zA-Z0-9]+|\/?>)|\b(const|let|function|return|import|from|export|default|async|await|new|class|SELECT|FROM|WHERE)\b|(\b\d+\b)/g
const CLS = ['', 'c', 's', 't', 'k', 'n']
function highlight(line) {
  const out = []; let last = 0, m, i = 0
  RE.lastIndex = 0
  while ((m = RE.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    const g = m.findIndex((x, j) => j > 0 && x !== undefined)
    out.push(<span key={i++} className={'tk-' + CLS[g]}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  out.push(line.slice(last))
  return out
}
export default function CodeEditor({ file, code, notes = {} }) {
  return (
    <div className="editor">
      <div className="editor-bar"><i /><i /><i /><span>{file}</span></div>
      <pre>{code.split('\n').map((l, n) => (
        <div key={n} className="ln"><em>{n + 1}</em><code>{highlight(l)}</code>{notes[n + 1] && <small>← {notes[n + 1]}</small>}</div>
      ))}</pre>
    </div>
  )
}
