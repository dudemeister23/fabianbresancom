import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, Plus, Minus, Menu, X, Pause, Play } from 'lucide-react';
import './styles.css';

const work = [
  { category: 'Ophthalmology', title: 'A clearer view of geographic atrophy.', label: 'PHYSICIAN EDUCATION / ASRS 2026', description: 'Scientific direction for an imaging-focused geographic atrophy program with retina specialists Arshad Khanani and Glenn Jaffe, presented in conjunction with ASRS 2026.', detail: 'The work brings imaging biomarkers, diagnostic tools, and clinical-trial evidence into education for ophthalmologists. My role connects the scientific evidence, faculty perspective, and educational design.', tags: ['Retina', 'Clinical evidence', 'Faculty collaboration'], art: 'retina' },
  { category: 'Physician education', title: 'Evidence physicians can put to work.', label: 'INDEPENDENT MEDICAL EDUCATION', description: 'Educational strategy across ophthalmology, endocrinology, gastroenterology, and other complex therapeutic areas, from practice-gap analysis to outcomes measurement.', detail: 'At MLI, I lead scientific direction across the independent education lifecycle. Earlier at MedEdicus, I directed ophthalmology portfolios and a cross-functional team creating symposia, webcasts, podcasts, and interactive programs.', tags: ['Educational design', 'KOL engagement', 'Outcomes'], art: 'waves' },
  { category: 'Medical intelligence', title: 'Better systems behind the science.', label: 'EVIDENCE INFRASTRUCTURE', description: 'Medical-intelligence systems for literature surveillance, evidence mapping, and scientific-accuracy auditing, built and deployed for daily use.', detail: 'I design the infrastructure that supports scientific judgment: finding relevant literature, connecting claims to evidence, and bringing accuracy checks into the review process. Human scientific oversight remains central.', tags: ['Literature surveillance', 'Evidence mapping', 'Quality control'], art: 'network' },
];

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
  const [menu,setMenu]=useState(false);
  const [paused,setPaused]=useState(false);
  const [active,setActive]=useState(0);
  const [expanded,setExpanded]=useState(false);
  const [career,setCareer]=useState<number|null>(0);
  const item=work[active];
  useEffect(()=>{
    const listener=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false);};
    window.addEventListener('keydown',listener);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    return ()=>{window.removeEventListener('keydown',listener);observer.disconnect();};
  },[]);
  const jobs=[
    { date:'2026 / PRESENT',company:'Medical Learning Institute',role:'VP, Medical & Scientific Strategy',body:'Lead scientific strategy, evidence synthesis, faculty engagement, educational design, and outcomes measurement across independent medical education. Build the medical-intelligence and portfolio-review systems supporting that work.' },
    { date:'2022 / 2025',company:'MedEdicus',role:'Senior Content Manager',body:'Promoted from Medical Education Content Developer to Senior Content Manager. Led ophthalmology and other education portfolios, directed a cross-functional content team, and carried programs from faculty insight through production and outcomes.' },
    { date:'2020 / 2022',company:'Max Planck Florida Institute',role:'Medical Writer / Research Scientist',body:'Supported more than 30 neuroscience grant applications, developed clinical references, and contributed scientific writing and editorial direction for research publications.' },
    { date:'2019 / 2020',company:'Boca Raton Regional Hospital',role:'Medical Intern',body:'Clinical rotations in neurology, surgery, and internal medicine. A clinical foundation that continues to inform how I assess evidence and design physician education.' },
  ];
  return <div className={paused ? "site motion-paused" : "site"}>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header"><a className="wordmark" href="#home" aria-label="Fabian Bresan home">fabian bresan<span>MD</span></a><button className="menu-toggle" aria-expanded={menu} aria-controls="navigation" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav id="navigation" className={menu?'open':''} aria-label="Main navigation">{[['Perspective','perspective'],['Selected work','work'],['Experience','experience']].map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={()=>setMenu(false)}>Let’s connect <ArrowUpRight size={15}/></a></nav></header>
    <main id="main">
      <section id="home" className="hero"><div className="hero-glow"/><div className="hero-art"><Field paused={paused}/></div><div className="hero-content"><p className="eyebrow"><span className="status-dot"/> PHYSICIAN. STRATEGIST. BUILDER.</p><h1>Clinical depth.<br/>A broader <em>perspective.</em></h1><p className="hero-summary">I turn clinical evidence into scientific strategy,<br className="desktop-break"/> physician education, and systems that make both stronger.</p><a className="text-link" href="#work">Explore my work <ArrowDown size={17}/></a></div><div className="hero-bottom"><span>FABIAN BRESAN, MD <span className="muted">/</span> MEDICAL & SCIENTIFIC STRATEGY</span><button className="motion" onClick={()=>setPaused(!paused)} aria-label={paused?'Play background animation':'Pause background animation'}>{paused?<Play size={13}/>:<Pause size={13}/>}<span>{paused?'Play motion':'Pause motion'}</span></button></div></section>
      <section id="perspective" className="section perspective"><div className="section-label reveal"><span>01 / PERSPECTIVE</span><span>THE PHYSICIAN COMES FIRST</span></div><div className="intro-grid reveal"><h2>Science is the starting point.<br/><em>Judgment gives it direction.</em></h2><div><p className="lead">I’m a physician executive working at the intersection of clinical evidence, medical strategy, and physician education.</p><p>As VP of Medical and Scientific Strategy at Medical Learning Institute, I lead independently developed education across complex therapeutic areas. Ophthalmology is the deepest through-line in my work.</p><p>My background spans clinical training, neuroscience research, and education leadership. It shapes how I read the evidence, work with faculty, and build programs around the decisions physicians face.</p></div></div><div className="pillars reveal"><div><span className="tiny">FOUNDATION</span><h3>Clinical evidence</h3><p>Medical training and scientific scrutiny, applied to questions that matter in practice.</p></div><div><span className="tiny">FOCUS</span><h3>Physician education</h3><p>Practice gaps translated into educational strategy, faculty collaboration, and meaningful assessment.</p></div><div><span className="tiny">OPERATING RANGE</span><h3>Medical intelligence</h3><p>Purpose-built systems for literature surveillance, evidence mapping, and accuracy review.</p></div></div></section>
      <section id="work" className="section work"><div className="section-label reveal"><span>02 / SELECTED WORK</span><span>EVIDENCE INTO PRACTICE</span></div><div className="section-heading reveal"><h2>Depth in the science.<br/><em>Range in the execution.</em></h2><p>A few ways that clinical thinking<br/>becomes practical work.</p></div><div className="work-tabs" role="tablist" aria-label="Selected work" onKeyDown={e=>{let next=active;if(e.key==='ArrowRight')next=(active+1)%3;else if(e.key==='ArrowLeft')next=(active+2)%3;else if(e.key==='Home')next=0;else if(e.key==='End')next=2;else return;e.preventDefault();setActive(next);setExpanded(false);document.getElementById('work-tab-'+next)?.focus();}}>{work.map((w,i)=><button key={w.category} role="tab" id={'work-tab-'+i} aria-selected={active===i} aria-controls="work-panel" tabIndex={active===i?0:-1} onClick={()=>{setActive(i);setExpanded(false);}}><span>0{i+1}</span>{w.category}<ArrowUpRight size={15}/></button>)}</div><div className="work-panel" role="tabpanel" id="work-panel" aria-labelledby={'work-tab-'+active} tabIndex={0}><div className={'work-art '+item.art} aria-hidden="true"><div className="art-orbit"/><div className="art-orbit second"/><div className="art-orbit third"/><div className="art-core"/><span className="art-caption">{active===0?'THE SCIENCE OF SEEING':active===1?'FROM EVIDENCE TO UNDERSTANDING':'CONNECTED EVIDENCE'}</span></div><div className="work-copy" key={active}><p className="tiny">{item.label}</p><h3>{item.title}</h3><p>{item.description}</p><div className="tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><button className="text-link" aria-expanded={expanded} aria-controls="work-detail" onClick={()=>setExpanded(!expanded)}> {expanded?'Less detail':'Inside the work'} {expanded?<Minus size={17}/>:<Plus size={17}/>}</button><p id="work-detail" hidden={!expanded} className="detail">{item.detail}</p></div></div></section>
      <section className="section lens"><div className="section-label reveal"><span>03 / A CLOSER LOOK</span><span>OPHTHALMOLOGY</span></div><div className="lens-grid reveal"><div><p className="eyebrow">A SPECIALTY THAT SHAPES MY PERSPECTIVE</p><h2>Small structures.<br/><em>Profound consequences.</em></h2></div><div><p className="lead">Ophthalmology brings precision, rapidly evolving evidence, and the very human importance of preserving sight into the same conversation.</p><p>My education work spans geographic atrophy, thyroid eye disease, dry eye and ocular-surface disease, and intraocular lenses. That depth sits within a broader portfolio across endocrinology, gastroenterology, neuroscience, and other therapeutic areas.</p><div className="lens-tags"><span>Retina</span><span>Ocular surface</span><span>Thyroid eye disease</span><span>Intraocular lenses</span></div></div></div></section>
      <section id="experience" className="section experience"><div className="section-label reveal"><span>04 / EXPERIENCE</span><a href="/resume.pdf" target="_blank" rel="noreferrer">View full CV <ArrowUpRight size={14}/></a></div><div className="experience-grid"><div className="reveal"><h2>A clinical foundation.<br/><em>An expanding remit.</em></h2><p>From clinical medicine and neuroscience<br/>to scientific and educational leadership.</p></div><div>{jobs.map((job,i)=><div className="job" key={job.company}><button aria-expanded={career===i} aria-controls={'job-'+i} onClick={()=>setCareer(career===i?null:i)}><span className="tiny">{job.date}</span><span className="job-title"><strong>{job.company}</strong><span>{job.role}</span></span>{career===i?<Minus size={18}/>:<Plus size={18}/>}</button><p id={'job-'+i} hidden={career!==i}>{job.body}</p></div>)}</div></div></section>
      <section className="section about"><div className="about-photo"><img src="/images/hero.png?v=2" alt="Fabian Bresan, MD" loading="lazy" width="1184" height="864"/></div><div className="about-copy reveal"><p className="tiny">A LITTLE MORE CONTEXT</p><h2>Medicine, philosophy,<br/><em>and a habit of building.</em></h2><p>Before medicine, I studied philosophy. The questions changed, but the discipline of examining assumptions, weighing evidence, and making a reasoned judgment stayed with me.</p><p>I earned my MD at Goethe University Frankfurt and an MA in Philosophy at Heythrop College, University of London. Today, I bring that perspective to scientific strategy and to building the tools that help teams do their work well.</p><div className="about-meta"><span>PALM BEACH GARDENS, FL</span><span>ENGLISH & GERMAN</span></div></div></section>
      <section id="contact" className="section contact"><p className="eyebrow">START A CONVERSATION</p><h2>What are you<br/><em>working toward?</em></h2><p>Let’s talk about medical strategy, physician education,<br/>and the next challenge worth solving.</p><a className="contact-email" href="mailto:fabianbresan@me.com">fabianbresan@me.com <ArrowUpRight/></a><div className="contact-links"><a href="https://www.linkedin.com/in/fabianbresan/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a><a href="/resume.pdf" target="_blank" rel="noreferrer">Curriculum vitae <ArrowUpRight size={15}/></a></div></section>
    </main><footer><span>© {new Date().getFullYear()} Fabian Bresan, MD</span><span>CLINICAL DEPTH. A BROADER PERSPECTIVE.</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
