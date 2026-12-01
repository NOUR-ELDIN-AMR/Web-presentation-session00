import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, PenTool, Code2, FlaskConical, Rocket, Globe, Server, Database, Monitor, Search, Layers, GitBranch, GitCommit, GitPullRequest, Cloud, User, Palette, Zap, FileCode, Package, Link2, Github, Linkedin, Users, Star } from 'lucide-react'
import Slide from '../components/Slide'
import CodeEditor from '../components/CodeEditor'
import InteractiveCard from '../components/InteractiveCard'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import Quiz from '../components/Quiz'

const sym = ['</>', '{ }', '=>', '()', '[]', '&&', '#', '<div>', 'npm', 'git', 'const', 'async']
export const Slide01 = () => (
  <div className="slide-body hero">
    {sym.map((s, i) => <motion.span key={i} className="float" style={{ left: `${(i * 8.3) % 95}%`, top: `${(i * 37) % 85}%` }}
      animate={{ y: [0, -24, 0], opacity: [0.15, 0.5, 0.15] }} transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.3 }}>{s}</motion.span>)}
    <motion.p className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>DEVELOPER CONFERENCE 2026</motion.p>
    <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>WEB DEVELOPMENT</motion.h1>
    <motion.p className="sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>From Ideas to Interactive Experiences.</motion.p>
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} style={{ maxWidth: 440, width: '100%' }}>
      <CodeEditor file="hello.js" code={'const web = "your canvas";\nbuild(web); // press → to begin'} />
    </motion.div>
  </div>
)

export const Slide02 = () => (
  <Slide kicker="01 / THE BIG PICTURE" title="What is web development?">
    <p className="lead">Building and maintaining websites and apps that run in a browser. Click each stage to see how an idea becomes a live product.</p>
    <ArchitectureDiagram steps={[
      { icon: Lightbulb, t: 'Idea', d: 'Define the problem, the audience and the goals.' },
      { icon: PenTool, t: 'Design', d: 'Sketch wireframes and pick colors, type and layout in tools like Figma.' },
      { icon: Code2, t: 'Development', d: 'Write HTML, CSS, JavaScript and server code.' },
      { icon: FlaskConical, t: 'Testing', d: 'Find bugs, check responsiveness and accessibility.' },
      { icon: Rocket, t: 'Deployment', d: 'Publish to a host so anyone in the world can visit.' }]} />
  </Slide>
)

export const Slide03 = () => (
  <Slide kicker="02 / HOW THE WEB WORKS" title="Browser meets server">
    <ArchitectureDiagram steps={[
      { icon: Monitor, t: 'Browser (client)', d: 'You type a URL. The browser is the client that asks for a page.' },
      { icon: Search, t: 'DNS', d: 'The Domain Name System turns example.com into an IP address like 93.184.216.34.' },
      { icon: Server, t: 'Server', d: 'Receives the HTTP request over HTTPS (the encrypted version of HTTP) and prepares a response.' },
      { icon: Globe, t: 'Response', d: 'The server replies with a status code (200 OK) plus HTML, CSS and JS, and the browser renders the page.' }]} />
    <CodeEditor file="request.http" code={'GET /index.html HTTP/1.1\nHost: example.com\n\nHTTP/1.1 200 OK\nContent-Type: text/html'} notes={{ 1: 'request', 4: 'response' }} />
  </Slide>
)

export const Slide04 = () => (
  <Slide kicker="03 / FRONTEND" title="What users see and touch">
    <p className="lead">Frontend is everything in the browser. Three technologies, three jobs. Tap a card.</p>
    <div className="grid3">
      <InteractiveCard icon={FileCode} title="HTML" tag="Structure"><p>The skeleton: headings, paragraphs, images, links, forms.</p></InteractiveCard>
      <InteractiveCard icon={Palette} title="CSS" tag="Styling"><p>The skin: colors, fonts, spacing, layout and responsive design.</p></InteractiveCard>
      <InteractiveCard icon={Zap} title="JavaScript" tag="Behavior"><p>The muscles: clicks, animations, fetching data, updating the page.</p></InteractiveCard>
    </div>
  </Slide>
)

const html = `<main>
  <h1>Hello, Web!</h1>
  <p>I am learning HTML.</p>
  <a href="#">Learn more</a>
</main>`
export const Slide05 = () => (
  <Slide kicker="04 / HTML" title="The structure of every page">
    <div className="split">
      <CodeEditor file="index.html" code={html} notes={{ 2: 'heading', 4: 'link' }} />
      <div className="preview light"><h1>Hello, Web!</h1><p>I am learning HTML.</p><a href="#" onClick={e => e.preventDefault()}>Learn more</a></div>
    </div>
  </Slide>
)

export const Slide06 = () => {
  const [on, setOn] = useState(false)
  const css = `.card {\n  display: flex;\n  gap: 12px;\n  padding: 20px;\n  border-radius: 16px;\n  background: #6366f1;\n  color: white;\n}`
  return (
    <Slide kicker="05 / CSS" title="Style, layout, responsive">
      <p className="lead">Colors, typography, Flexbox, Grid and media queries. Toggle the stylesheet.</p>
      <div className="split">
        <CodeEditor file="style.css" code={css} />
        <div className="preview light">
          <div style={on ? { display: 'flex', gap: 12, padding: 20, borderRadius: 16, background: '#6366f1', color: '#fff', transition: 'all .4s' } : { transition: 'all .4s' }}>
            <span>Item 1</span><span>Item 2</span><span>Item 3</span></div>
          <button className="cta" onClick={() => setOn(v => !v)}>{on ? 'Before (no CSS)' : 'After (apply CSS)'}</button>
        </div>
      </div>
    </Slide>
  )
}

export const Slide07 = () => {
  const [n, setN] = useState(0), [items, setItems] = useState(['Learn HTML']), [txt, setTxt] = useState('')
  const add = e => { e.preventDefault(); if (txt.trim()) { setItems(i => [...i, txt.trim()]); setTxt('') } }
  return (
    <Slide kicker="06 / JAVASCRIPT" title="Making pages come alive">
      <div className="split">
        <CodeEditor file="app.js" code={`const btn = document.querySelector('button');\nlet count = 0;\nbtn.addEventListener('click', () => {\n  count++;\n  btn.textContent = count;\n});`} notes={{ 3: 'event listener', 5: 'DOM update' }} />
        <div className="preview">
          <button className="cta" onClick={() => setN(n + 1)}>Clicked {n} times</button>
          <form onSubmit={add} className="row"><input value={txt} onChange={e => setTxt(e.target.value)} placeholder="Add a task..." aria-label="New task" /><button className="cta">Add</button></form>
          <ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      </div>
    </Slide>
  )
}

export const Slide08 = () => {
  const fw = {
    React: ['By Meta. Reusable components and state. The most popular choice.', 'function Hello({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}'],
    Vue: ['Friendly and easy to learn. Templates plus reactive data.', '<template>\n  <h1>Hello, {{ name }}!</h1>\n</template>'],
    Angular: ['By Google. A complete toolkit for big applications.', '@Component({\n  template: "<h1>Hello, {{ name }}!</h1>"\n})'] }
  const [k, setK] = useState('React')
  return (
    <Slide kicker="FRAMEWORKS" title="Frameworks: don't start from zero">
      <p className="lead">A framework is a ready-made toolkit. Like building with prefab parts instead of making every brick yourself. Pick one to see the same example.</p>
      <div className="split">
        <div>
          <div className="tree">{Object.keys(fw).map(n => <button key={n} className={'node' + (k === n ? ' on' : '')} onClick={() => setK(n)}><Layers size={18} />{n}</button>)}</div>
          <p className="detail">{fw[k][0]}</p>
          <p className="muted">Different tools, same idea: split the UI into reusable pieces.</p>
        </div>
        <CodeEditor file={k === 'Vue' ? 'Hello.vue' : k === 'Angular' ? 'hello.component.ts' : 'Hello.jsx'} code={fw[k][1]} />
      </div>
    </Slide>
  )
}

export const Slide09 = () => (
  <Slide kicker="NEXT STOP · BACKEND" title="Behind the interface">
    <p className="lead">Everything the user doesn't see. We won't dive deep today. We get there once the frontend is solid.</p>
    <div className="grid3">
      <InteractiveCard icon={Server} title="Receives requests" tag="Listens"><p>The frontend asks, the backend answers.</p></InteractiveCard>
      <InteractiveCard icon={Code2} title="Applies the rules" tag="Thinks"><p>Checks who the user is and decides what is allowed.</p></InteractiveCard>
      <InteractiveCard icon={Database} title="Handles data" tag="Remembers"><p>Saves and loads information for the app.</p></InteractiveCard>
    </div>
  </Slide>
)

export const Slide11 = () => (
  <Slide kicker="10 / FULL STACK" title="Frontend meets backend">
    <ArchitectureDiagram steps={[
      { icon: User, t: 'User', d: 'Clicks "Load users" in the interface.' },
      { icon: Monitor, t: 'React', d: 'An event handler runs and calls fetch().' },
      { icon: Link2, t: 'API request', d: 'GET /api/users travels over HTTPS.' },
      { icon: Server, t: 'Backend', d: 'The backend receives the request and runs the logic.' },
      { icon: Database, t: 'Database', d: 'The query returns matching rows or documents.' },
      { icon: Package, t: 'Response', d: 'The backend sends JSON. React updates state and re-renders the UI.' }]} />
    <CodeEditor file="Users.jsx" code={`useEffect(() => {\n  fetch('/api/users')\n    .then(res => res.json())\n    .then(data => setUsers(data));\n}, []);`} />
  </Slide>
)

export const Slide12 = () => (
  <Slide kicker="11 / VERSION CONTROL" title="Git & GitHub">
    <ArchitectureDiagram steps={[
      { icon: Package, t: 'Repository', d: 'A project folder with its full history. git init or git clone.' },
      { icon: GitBranch, t: 'Branch', d: 'An isolated line of work: git switch -c feature.' },
      { icon: GitCommit, t: 'Commit', d: 'A saved snapshot: git commit -m "Add navbar".' },
      { icon: GitPullRequest, t: 'Pull request', d: 'Propose your branch for review on GitHub.' },
      { icon: Layers, t: 'Merge', d: 'Teammates approve and your work joins main.' }]} />
  </Slide>
)

export const Slide13 = () => (
  <Slide kicker="12 / DEPLOYMENT" title="From localhost to the world">
    <ArchitectureDiagram steps={[
      { icon: Monitor, t: 'Local', d: 'Develop at localhost:5173 with npm run dev.' },
      { icon: GitBranch, t: 'Push', d: 'git push sends code to GitHub.' },
      { icon: Cloud, t: 'Build', d: 'Vercel or Netlify runs npm run build automatically.' },
      { icon: Globe, t: 'Domain', d: 'Hosting serves your files; a domain name points to them.' },
      { icon: Rocket, t: 'Live', d: 'Anyone can visit https://yourapp.vercel.app.' }]} />
  </Slide>
)

export const Slide14 = () => (
  <Slide kicker="13 / CHALLENGE" title="Live coding challenge"><Quiz /></Slide>
)

const G = ['#4285f4', '#ea4335', '#fbbc04', '#34a853']
const Rainbow = ({ t }) => <>{t.split('').map((c, i) => <span key={i} style={{ color: c === ' ' ? 'inherit' : G[i % 4] }}>{c}</span>)}</>
const photos = import.meta.glob('../assets/photo.*', { eager: true, query: '?url', import: 'default' })
const photo = Object.values(photos)[0]
const GH = 'https://github.com/NOUR-ELDIN-AMR', LI = 'https://www.linkedin.com/in/nour-eldin-amr-141952288/'
const Links = () => <div className="links"><a className="lnk" href={GH} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a><a className="lnk" href={LI} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a></div>
const oi = [['HTML', '#ea4335'], ['CSS', '#4285f4'], ['JS', '#fbbc04'], ['React', '#22d3ee'], ['Git', '#ea4335'], ['UI', '#34a853']]
const Orbit = () => (
  <div className="orbit">
    <div className="o-core">{'</>'}</div>
    {[oi.slice(0, 3), oi.slice(3)].map((r, k) => <div key={k} className={'o-ring r' + (k + 1)}>{r.map(([t, c], i) => <span key={t} style={{ '--a': `${i * 120}deg`, color: c, borderColor: c }}><b>{t}</b></span>)}</div>)}
    <motion.div className="o-card" animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 4 }}><CodeEditor file="app.js" code={'let you = "a developer";'} /></motion.div>
    <motion.div className="o-card two" animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 5 }}><CodeEditor file="index.html" code={'<h1>Hello, Web!</h1>'} /></motion.div>
  </div>
)
const Portrait = ({ small }) => (
  <div className={'portrait' + (small ? ' sm' : '')}>
    <div className="p-glow" />
    <div className="p-frame">{photo ? <img src={photo} alt="Nour Eldin" /> : <span>N</span>}</div>
    <motion.div className="p-chip c1" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}><Code2 size={14} /> Web Developer</motion.div>
    <motion.div className="p-chip c2" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3.6 }}><Github size={14} /> NOUR-ELDIN-AMR</motion.div>
    <div className="p-name"><strong>Nour Eldin</strong><small>Second Year Web Developer</small></div>
  </div>
)

export const SlideOpen = () => (
  <div className="slide-body hero left">
    <motion.p className="pill" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>SESSION 0 · WEB DEV ROADMAP</motion.p>
    <motion.h1 className="white" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>What is <Rainbow t="Web Dev?" /></motion.h1>
    <div className="gbar" />
    <p className="sub">How websites work, from zero.<br />No experience needed, just curiosity.</p>
    <div className="who"><b>N</b><div><strong>Nour Eldin</strong><small>Second Year Web Developer</small></div></div>
    <div className="chips"><span>Interactive</span><span>Live code</span><span>GitHub</span><span>LinkedIn</span></div>
    <Orbit />
  </div>
)

export const SlideHello = () => (
  <div className="slide-body hello">
    <Portrait />
    <div>
      <p className="pill red">HELLO, I'M</p>
      <h1 className="white">NOUR ELDIN</h1>
      <p className="lead">Second Year Web Developer, and your guide through this journey.</p><Links />
      <div className="grid2">
        {[['Level', 'Second year web developer'], ['What I love', 'Building interactive websites'], ['My goal for you', 'Turn a normal user into a programmer'], ['Talk to me', 'Ask anything, during or after']].map(([a, b], i) =>
          <div key={a} className="info" style={{ borderTop: `3px solid ${G[i]}` }}><b>{a}</b><small>{b}</small></div>)}
      </div>
    </div>
  </div>
)

export const SlidePoll = () => {
  const o = ['Never built a website', 'I know some HTML', 'I code every day', "I've deployed a project"]
  const [c, setC] = useState([0, 0, 0, 0])
  const bump = (i, d) => setC(c.map((v, n) => n === i ? Math.max(0, v + d) : v))
  const total = c.reduce((a, b) => a + b, 0)
  return (
    <Slide kicker="QUICK POLL · RAISE YOUR HAND" title="How much do you code today?">
      <div className="pollwrap">
        <div className="poll">{o.map((t, i) => <div key={t} className="opt2" style={{ borderLeft: `4px solid ${G[i]}` }}>
          <span>{t}</span><button className="icon" aria-label="minus" onClick={() => bump(i, -1)}>−</button><b>{c[i]}</b><button className="icon" aria-label="plus" onClick={() => bump(i, 1)}>+</button></div>)}</div>
        <div className="tot"><motion.b key={total} initial={{ scale: 1.3 }} animate={{ scale: 1 }}>{total}</motion.b><span>hands raised</span><button className="ghost" onClick={() => setC([0, 0, 0, 0])}>Reset</button></div>
      </div>
    </Slide>
  )
}

export const SlidePlan = () => {
  const st = [['HTML', 'The structure of every page'], ['CSS', 'Style, layout and responsive design'], ['JavaScript', 'Make pages interactive'], ['Frameworks', 'Build faster with ready-made toolkits'], ['Frameworks + JavaScript', 'Mix them to build real apps'], ['Backend', 'Then we step behind the interface'], ['GitHub & LinkedIn', 'Along the way, to show your work']]
  return (
    <Slide kicker="THE ROADMAP" title="Your path, step by step">
      <div className="road">
        <motion.i className="road-line" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
        <motion.b className="road-dot" animate={{ top: ['0%', '100%'] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
        {st.map(([t, d], i) => <motion.div key={t} className="stop" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.22 }}>
          <span className="num" style={{ background: G[i % 4] }}>{i + 1}</span><div><strong>{t}</strong><small>{d}</small></div></motion.div>)}
      </div>
    </Slide>
  )
}

export const SlideGitHub = () => (
  <Slide kicker="LESSON · GITHUB" title="GitHub is your developer portfolio">
    <p className="lead">Recruiters read your GitHub before your CV. Tap each card.</p><Links />
    <div className="grid3">
      <InteractiveCard icon={Github} title="Repositories" tag="Your projects"><p>One repo per project, with a clear name and a README that shows a screenshot and how to run it.</p></InteractiveCard>
      <InteractiveCard icon={Star} title="Profile README" tag="Your front page"><p>Create a repo named exactly like your username. Its README appears on your profile.</p></InteractiveCard>
      <InteractiveCard icon={GitCommit} title="Commit often" tag="Your habit"><p>Small commits with clear messages. The green contribution graph shows consistency.</p></InteractiveCard>
      <InteractiveCard icon={Users} title="Collaborate" tag="Your team skill"><p>Fork, branch, open a pull request, and contribute to open source.</p></InteractiveCard>
    </div>
    <CodeEditor file="terminal" code={`git init\ngit add .\ngit commit -m "First commit"\ngit remote add origin https://github.com/you/site.git\ngit push -u origin main`} />
  </Slide>
)

export const SlideLinkedIn = () => (
  <Slide kicker="LESSON · LINKEDIN" title="LinkedIn is your professional identity">
    <p className="lead">Turn your skills into opportunities. Tap each card.</p><Links />
    <div className="grid3">
      <InteractiveCard icon={User} title="Headline & photo" tag="First impression"><p>Say what you do: "Web Developer | React | Node.js". Use a clear, friendly photo.</p></InteractiveCard>
      <InteractiveCard icon={FileCode} title="Featured projects" tag="Proof"><p>Pin your live sites and GitHub repos so people can see real work.</p></InteractiveCard>
      <InteractiveCard icon={Users} title="Network" tag="Connections"><p>Follow developers, join communities, comment, and share what you learn.</p></InteractiveCard>
      <InteractiveCard icon={Linkedin} title="Post your journey" tag="Visibility"><p>Share a project or lesson each week. Consistency builds your name.</p></InteractiveCard>
    </div>
  </Slide>
)

export const SlideThanks = () => (
  <div className="slide-body hero left">
    <div className="gdots">{G.map((c, k) => <motion.i key={c} style={{ background: c }} animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 1.4, delay: k * 0.15 }} />)}</div>
    <p className="pill">GDG ON CAMPUS · GOOGLE DEVELOPER GROUPS</p>
    <motion.h1 className="white" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>Thank you! <Rainbow t="Questions?" /></motion.h1>
    <div className="gbar" />
    <div className="who"><b>N</b><div><strong>Nour Eldin</strong><small>Second Year Web Developer</small></div></div>
    <Links />
    <motion.div className="next" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}><small>NEXT STEP</small><strong>Build your first web page</strong><span>Bring a laptop and your curiosity.</span></motion.div>
    <div className="thanks-photo"><Portrait small /></div>
  </div>
)
export default [SlideOpen, SlideHello, SlidePoll, SlidePlan, Slide02, Slide04, Slide05, Slide06, Slide07, Slide08, Slide09, Slide11, Slide12, SlideGitHub, SlideLinkedIn, Slide13, SlideThanks]
