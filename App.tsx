import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, Plus, Minus, Menu, X, Pause, Play, BookOpen, Microscope } from 'lucide-react';
import './styles.css';

const programs = [
  {
    id: 'ga-webcast', label: 'MEDEDICUS / CE WEBCAST', image: '/images/portfolio/geographic-atrophy-webcast.jpg',
    title: 'Complement Inhibition in Geographic Atrophy', subtitle: 'Slowing Progression With Novel Treatments',
    faculty: 'Steven Ferrucci, OD, FAAO · Arshad M. Khanani, MD, MA',
    description: 'I worked with Steven Ferrucci and Arshad Khanani on this optometry program, bringing the evolving GA treatment landscape into a discussion of diagnosis and referral.',
    href: 'https://www.youtube.com/watch?v=Kb1hqm0W8c0', action: 'Watch the webcast', className: 'sand',
  },
  {
    id: 'dry-eye', label: 'MEDEDICUS / CME & CE PODCAST', image: '/images/portfolio/evaporative-dry-eye-podcast.jpg',
    title: 'Discussing Evaporative Dry Eye', subtitle: 'Updates on Diagnosis and New Treatments',
    faculty: 'Leslie E. O’Dell, OD, FAAO · Lisa M. Nijm, MD, JD',
    description: 'I worked with Leslie O’Dell and Lisa Nijm on a conversation about evaporative dry eye, connecting clinical perspectives from optometry and ophthalmology in an accessible audio format.',
    href: 'https://www.youtube.com/watch?v=C61gcBHavvA', action: 'Listen to the podcast', className: 'peach',
  },
];

const jobs = [
  { date: '2026 / PRESENT', company: 'Medical Learning Institute', role: 'VP, Medical & Scientific Strategy', body: 'Lead scientific strategy, evidence synthesis, faculty engagement, educational design, and outcomes measurement across independent medical education. Build the medical-intelligence and portfolio-review systems supporting that work.' },
  { date: '2022 / 2025', company: 'MedEdicus', role: 'Medical Education Content Developer → Senior Content Manager', body: 'Led ophthalmology education portfolios and a cross-functional content team. Worked across live symposia, webcasts, podcasts, and interactive programs, from faculty collaboration through production and outcomes reporting.' },
  { date: '2020 / 2022', company: 'Max Planck Florida Institute for Neuroscience', role: 'Scientific writing support', body: 'Contributed literature reviews, clinical references, and editorial assistance for neuroscience research. This was scientific assistance, rather than an employment appointment.' },
  { date: '2019 / 2020', company: 'Boca Raton Regional Hospital', role: 'Medical Intern', body: 'Clinical rotations in neurology, surgery, and internal medicine. This training continues to inform how I assess evidence and approach physician education.' },
];

function ExternalLink({ href, children, className = 'text-link' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}

function Field({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0, time = 0, visible = true;
    let seed = 41;
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const points = Array.from({ length: 1800 }, () => ({ a: random() * Math.PI * 2, r: .26 + Math.pow(random(), .65) * .74, z: random(), size: random(), phase: random()*6.28 }));
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width * .47, height * .46);
      const cx = width * .5, cy = height * .5;
      const wash = ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.3);
      wash.addColorStop(0,'rgba(4,16,17,0)'); wash.addColorStop(.42,'rgba(18,73,65,.12)'); wash.addColorStop(.7,'rgba(100,148,107,.08)'); wash.addColorStop(1,'rgba(4,16,17,0)');
      ctx.fillStyle=wash;ctx.fillRect(0,0,width,height);
      for (const p of points) {
        const a = p.a + time * .025 + Math.sin(p.r*19+p.phase)*.022;
        const radial = radius * p.r * (1 + .025*Math.sin(time*.45 + p.phase));
        const x = cx + Math.cos(a)*radial + pointer.current.x * 17*p.z;
        const y = cy + Math.sin(a)*radial*.86 + pointer.current.y * 17*p.z;
        const alpha = .2 + p.z*.65;
        ctx.fillStyle = p.size > .9 ? `rgba(237,203,150,${alpha})` : `rgba(133,199,172,${alpha})`;
        ctx.beginPath(); ctx.arc(x,y,p.size > .97 ? 1.9 : .4+p.size*.8,0,Math.PI*2);ctx.fill();
        if (p.size>.995) { ctx.strokeStyle=`rgba(192,229,200,${alpha*.4})`;ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke(); }
      }
      for(let j=0;j<90;j++){
        const a=j*Math.PI*2/90 + time*.025;
        ctx.strokeStyle='rgba(144,196,166,.065)';ctx.beginPath();
        for(let k=0;k<35;k++){const r=radius*(.27+k*.021);const b=a+Math.sin(k*.15+j)*.027;const x=cx+Math.cos(b)*r;const y=cy+Math.sin(b)*r*.86;k===0?ctx.moveTo(x,y):ctx.lineTo(x,y); }ctx.stroke();
      }
    };
    const resize = () => { const r=el.getBoundingClientRect();width=r.width;height=r.height;const dpr=Math.min(devicePixelRatio||1,2);el.width=width*dpr;el.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw(); };
    const tick = () => { if(!paused && !reduced.matches && visible && !document.hidden) {time+=.016;draw();} frame=requestAnimationFrame(tick); };
    const observer=new ResizeObserver(resize);observer.observe(el);
    const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;});intersection.observe(el);
    const change=()=>draw();reduced.addEventListener('change',change);
    resize();tick();
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();reduced.removeEventListener('change',change);};
  },[paused]);
  return <canvas ref={canvas} aria-hidden="true" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};}} onPointerLeave={()=>pointer.current={x:0,y:0}} />;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(false);
  const [career, setCareer] = useState<number | null>(0);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus(); }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [menu]);

  return <div className={paused ? 'site motion-paused' : 'site'}>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <a className="wordmark" href="#home" aria-label="Fabian Bresan home">fabian bresan<span>MD</span></a>
      <button ref={menuButton} className="menu-toggle" aria-expanded={menu} aria-controls="navigation" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation">
        {[['About', 'perspective'], ['Selected work', 'work'], ['Experience', 'experience']].map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenu(false)}>Let’s connect <ArrowUpRight size={15} /></a>
      </nav>
    </header>
    <main id="main">
      <section id="home" className="hero">
        <div className="hero-glow" /><div className="hero-art"><Field paused={paused} /></div>
        <div className="hero-content">
          <p className="eyebrow"><span className="status-dot" /> PHYSICIAN. STRATEGIST. BUILDER.</p>
          <h1>Clinical depth.<br />A broader <em>perspective.</em></h1>
          <p className="hero-summary">I’m Fabian Bresan, a physician leading medical and scientific strategy at Medical Learning Institute. I turn clinical evidence into physician education, with particular depth in ophthalmology.</p>
          <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <ArrowDown size={17} /></a><ExternalLink href="/resume.pdf">View CV</ExternalLink></div>
        </div>
        <div className="hero-bottom"><span>PALM BEACH GARDENS, FL <span className="muted">/</span> MEDICAL & SCIENTIFIC STRATEGY</span><button className="motion" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background animation' : 'Pause background animation'}>{paused ? <Play size={13} /> : <Pause size={13} />}<span>{paused ? 'Play motion' : 'Pause motion'}</span></button></div>
      </section>

      <section id="perspective" className="section introduction">
        <div className="intro-portrait"><img src="/images/fabian-portrait.jpg" alt="Fabian Bresan, MD" width="1184" height="864" loading="lazy" /></div>
        <div className="intro-copy"><p className="eyebrow">A PHYSICIAN’S PERSPECTIVE</p><h2>Evidence is where <br /><em>my work begins.</em></h2><p>I work with clinical experts to turn complex science into education that addresses the decisions physicians face. My background in medicine and philosophy shapes how I examine evidence, ask questions, and make a reasoned judgment.</p><p>Alongside that work, I build systems for literature surveillance, evidence mapping, and scientific review.</p><a className="text-link" href="#background">A little more about me <ArrowDown size={17} /></a></div>
      </section>

      <section id="work" className="section selected-work">
        <div className="section-label"><span>01 / SELECTED WORK</span><span>PROGRAMS & COLLABORATIONS</span></div>
        <div className="section-heading"><h2>See the work.</h2><p>A selection of programs I’ve helped bring to life,<br className="desktop-break" /> with the faculty and teams behind them.</p></div>
        <article className="featured-program" aria-labelledby="picture-title">
          <a className="feature-image-link" href="https://www.mlieducation.org/ptqc26/" target="_blank" rel="noreferrer" aria-label="View Picture This program page"><img src="/images/portfolio/picture-this-asrs-2026.jpg" alt="Picture This: Sharper Focus on Geographic Atrophy. Imaging-Based Strategies for Retina Specialists. Original MLI program artwork." width="1920" height="600" loading="lazy" /></a>
          <div className="feature-body"><div><p className="eyebrow">MLI / LIVE SYMPOSIUM / JULY 2026</p><h3 id="picture-title">Picture This:<br /><em>Sharper Focus on Geographic Atrophy</em></h3><p className="faculty">With Arshad M. Khanani, MD, MA, FASRS<br />and Glenn J. Jaffe, MD</p><p className="event-location">Montréal · Presented in conjunction with ASRS 2026</p></div><div><p className="role-label">MY CONTRIBUTION</p><p>I led scientific direction for this imaging-focused education program, working with retina specialists and the MLI team to connect the evidence with educational design.</p><p>The symposium paired imaging, clinical cases, and faculty discussion to explore GA detection and management. It was offered in person and by livestream.</p><ExternalLink href="https://www.mlieducation.org/ptqc26/">Explore the program</ExternalLink></div></div>
        </article>
        <div className="program-grid">{programs.map(program => <article key={program.id} className={'program-card ' + program.className} aria-labelledby={program.id}>
          <a className="program-image" href={program.href} target="_blank" rel="noreferrer" aria-label={program.action + ': ' + program.title}><img src={program.image} alt={program.title + ': ' + program.subtitle + '. Original MedEdicus program artwork.'} width="3290" height="1856" loading="lazy" /></a>
          <div className="program-body"><p className="eyebrow">{program.label}</p><h3 id={program.id}>{program.title}</h3><p className="program-subtitle">{program.subtitle}</p><p className="faculty">{program.faculty}</p><p>{program.description}</p><ExternalLink href={program.href}>{program.action}</ExternalLink></div>
        </article>)}</div>
        <p className="portfolio-note">Selected programs from my work at MLI and MedEdicus. Original artwork belongs to the respective providers. Historical programs are shown as work examples; credit availability may have changed.</p>
      </section>

      <section id="systems" className="section systems">
        <div className="section-label"><span>02 / BEHIND THE WORK</span><span>MEDICAL INTELLIGENCE</span></div>
        <div className="systems-grid"><div><h2>Better tools for<br /><em>scientific judgment.</em></h2><p>I design and build medical-intelligence infrastructure that supports human scientific review. The daily work includes finding relevant literature, connecting claims to their sources, and auditing scientific accuracy.</p><div className="workflow" aria-label="Scientific review workflow"><span>Find the evidence</span><ArrowUpRight size={17} /><span>Trace the claim</span><ArrowUpRight size={17} /><span>Review the science</span></div></div>
        <div className="notes"><p className="eyebrow">FROM MY NOTEBOOK</p><ExternalLink href="https://www.linkedin.com/feed/update/urn:li:activity:7470487164934459392/" className="note-link"><span><BookOpen size={22} /><strong>What do the citations actually say?</strong><span>My experience using scite to look beyond citation counts.</span></span></ExternalLink><ExternalLink href="https://www.linkedin.com/feed/update/urn:li:activity:7472613054715789312/" className="note-link"><span><Microscope size={22} /><strong>Why I build with a persistent workspace</strong><span>How I organize the context behind tools and analyses.</span></span></ExternalLink></div></div>
      </section>

      <section id="experience" className="section experience">
        <div className="section-label"><span>03 / EXPERIENCE</span><ExternalLink href="/resume.pdf">View full CV</ExternalLink></div>
        <div className="experience-grid"><div><h2>Medicine.<br />Education.<br /><em>Scientific leadership.</em></h2><p>Clinical training, scientific writing, and education leadership inform the work I do today.</p></div><div>{jobs.map((job, index) => <div className="job" key={job.company}><button aria-expanded={career === index} aria-controls={'job-' + index} onClick={() => setCareer(career === index ? null : index)}><span className="tiny">{job.date}</span><span className="job-title"><strong>{job.company}</strong><span>{job.role}</span></span>{career === index ? <Minus size={18} /> : <Plus size={18} />}</button><p id={'job-' + index} hidden={career !== index}>{job.body}</p></div>)}</div></div>
      </section>

      <section id="background" className="section background">
        <div className="background-copy"><p className="eyebrow">BEYOND THE JOB TITLE</p><h2>Medicine, philosophy,<br /><em>and a sense of responsibility.</em></h2><p>Before medicine, I studied philosophy. I earned my MA at Heythrop College, University of London, and later my MD at Goethe University Frankfurt. The habit of examining assumptions has stayed with me.</p><p>I also served as a volunteer community member of Nova Southeastern University’s Institutional Animal Care and Use Committee, contributing a community perspective to the care and humane treatment of animals in research.</p><ExternalLink href="https://www.linkedin.com/feed/update/urn:li:activity:7482434621847154688/">The story behind this photo</ExternalLink><div className="about-meta"><span>PALM BEACH GARDENS, FL</span><span>ENGLISH & GERMAN</span></div></div>
        <figure className="recognition-photo"><img src="/images/fabian-nsu-recognition.jpg" alt="Fabian holding a plaque recognizing his volunteer service on Nova Southeastern University’s Institutional Animal Care and Use Committee" width="1130" height="1392" loading="lazy" /><figcaption>Recognition for volunteer service at Nova Southeastern University.</figcaption></figure>
      </section>

      <section id="contact" className="section contact"><p className="eyebrow">LET’S CONNECT</p><h2>Good work starts<br /><em>with a conversation.</em></h2><p>I welcome conversations about medical and scientific strategy,<br className="desktop-break" /> physician education, and ophthalmology.</p><a className="email" href="mailto:fabianbresan@me.com">fabianbresan@me.com <ArrowUpRight size={28} /></a><div className="contact-links"><ExternalLink href="https://www.linkedin.com/in/fabianbresan/">LinkedIn</ExternalLink><ExternalLink href="/resume.pdf">Curriculum vitae</ExternalLink></div></section>
    </main>
    <footer><span>© {new Date().getFullYear()} Fabian Bresan, MD</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
