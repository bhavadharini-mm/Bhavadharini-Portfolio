import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, Server, Database, Wrench, GraduationCap, BriefcaseBusiness,
  ExternalLink, Download, Sparkles, MapPin, Phone, Send, ChevronRight
} from 'lucide-react';
import './style.css';

const projects = [
  {
    number: '01',
    name: 'SkillBridge',
    type: 'Full Stack Web Application',
    description: 'A smart freelance marketplace that connects clients and freelancers through role-based dashboards, project discovery, proposals, saved projects and profile management.',
    stack: ['React', 'Vite', 'Node.js', 'Express.js', 'REST API', 'JSON Storage'],
    live: 'https://skill-bridge-nine-tan.vercel.app/',
    github: 'https://github.com/bhavadharini-mm/SkillBridge',
    screenshot: '/skillbridge-preview.webp',
    featured: true
  },
  {
    number: '02',
    name: 'AI-Powered Personalized Skincare Recommendation System',
    type: 'AI-Assisted Project',
    description: 'An AI-assisted skincare project developed using Google AI Studio, exploring personalized skincare guidance and prompt-based application development.',
    stack: ['Google AI Studio', 'Generative AI'],
    live: 'https://bhavadharini-ai-dermacare.ai.studio',
    github: 'https://github.com/bhavadharini-mm',
    screenshot: '/dermacare-preview.webp'
  },
  {
    number: '03',
    name: 'AI Resume Builder',
    type: 'AI-Assisted Web Project',
    description: 'An AI-assisted resume analysis and builder project. The interface supports uploading a resume and comparing it with a target job description.',
    stack: ['Google AI Studio', 'Generative AI', 'Prompt Engineering'],
    github: 'https://github.com/bhavadharini-mm',
    screenshot: '/resume-ai-preview.webp'
  },
  {
    number: '04',
    name: 'To-Do List Web Application',
    type: 'Frontend Web Application',
    description: 'A task management dashboard with task creation, search, filters, priorities, completion tracking and progress statistics.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Google AI Studio'],
    live: 'https://to-do-list-3693.ai.studio',
    github: 'https://github.com/bhavadharini-mm',
    screenshot: '/todo-preview.webp'
  }
];

const skillGroups = [
  { icon: Code2, title: 'Programming', items: ['Python', 'Java', 'JavaScript'] },
  { icon: Layers3, title: 'Frontend', items: ['HTML5', 'CSS3', 'React.js', 'Bootstrap 5'] },
  { icon: Server, title: 'Backend', items: ['Node.js', 'Express.js', 'Django'] },
  { icon: Database, title: 'Database & Storage', items: ['MySQL', 'JSON-based Storage'] },
  { icon: Wrench, title: 'Tools & Platforms', items: ['Git', 'GitHub', 'VS Code', 'Google AI Studio', 'Vercel', 'Render'] }
];

const certifications = [
  'Data Analytics with Python — NPTEL, IIT Roorkee (64%)',
  'AI-First Software Development with Generative AI — Appin Technology',
  'Introduction to Generative AI — Simplilearn'
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    return () => { observer.disconnect(); revealObserver.disconnect(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const nav = [['home','Home'],['about','About'],['skills','Skills'],['experience','Experience'],['projects','Projects'],['contact','Contact']];

  return (
    <>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">B.</span><span>BHAVADHARINI<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([id,label]) => <a key={id} className={active === id ? 'nav-link active' : 'nav-link'} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>Bhavadharini<br/><span className="gradient-text">M M.</span></h1>
            <h2>Full Stack Developer <span className="muted">&</span><br className="mobile-break"/> Tech Enthusiast</h2>
            <p className="hero-description">I build responsive web experiences and explore how technology can solve real-world problems. Currently strengthening my skills in frontend and backend development.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17}/></a>
              <a className="button button-ghost" href="/Bhavadharini_MM_IT_Fresher_Resume_One_Page.pdf" download><Download size={17}/> Download CV</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/bhavadharini-mm" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href="https://www.linkedin.com/in/bhavadharini-mm-32023a294/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <a href="mailto:Bhavadharini.2505@gmail.com" aria-label="Email"><Mail size={18}/></a>
              <span className="social-divider"/>
              <span className="location"><MapPin size={14}/> Coimbatore, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="photo-card">
              <div className="photo-placeholder photo-filled">
                <img className="profile-photo" src="/profile.jpg" alt="Bhavadharini M M" />
              </div>
              <div className="photo-card-bottom"><span><span className="status-dot"/> Building & learning</span><Sparkles size={16}/></div>
            </div>
            <div className="float-chip chip-top"><Code2 size={16}/> <span>Clean Code</span></div>
            <div className="float-chip chip-bottom"><span className="chip-icon">✦</span><span>Always learning</span></div>
            <div className="hero-index">01 <span/> PORTFOLIO</div>
          </div>
          <a className="scroll-hint" href="#about"><span className="scroll-line"/> SCROLL TO EXPLORE <ArrowDown size={14}/></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading reveal"><p className="eyebrow">01 / ABOUT ME</p><h2>A little about <span className="gradient-text">my journey.</span></h2></div>
          <div className="about-grid">
            <div className="about-text reveal"><p className="large-copy">I'm a Computer Science and Engineering student with a passion for <span className="bright">web development</span>, practical problem-solving and emerging technologies.</p><p>Through academic projects and internship experience, I've been building my foundation in frontend and backend technologies. I enjoy turning ideas into useful applications, learning by building, and improving a little with every project.</p><p>I'm currently pursuing my B.E. in Computer Science and Engineering and looking forward to starting my career in software development.</p><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16}/></a></div>
            <div className="stats-grid reveal">
              <div className="stat-card"><strong>8.1</strong><span>CGPA</span><small>B.E. Computer Science</small></div>
              <div className="stat-card"><strong>04<span>+</span></strong><span>Projects</span><small>Academic & personal</small></div>
              <div className="stat-card"><strong>2027</strong><span>Graduation</span><small>Expected year</small></div>
              <div className="stat-card"><strong>∞</strong><span>Curiosity</span><small>Always learning</small></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading reveal"><p className="eyebrow">02 / WHAT I WORK WITH</p><h2>My technical <span className="gradient-text">toolkit.</span></h2><p className="section-subtitle">Technologies and tools I've learned and used across my coursework and projects.</p></div>
          <div className="skills-grid">{skillGroups.map((group,i) => { const Icon = group.icon; return <article className="skill-card reveal" style={{'--delay': `${i*80}ms`}} key={group.title}><div className="skill-icon"><Icon size={20}/></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item=><span className="tag" key={item}>{item}</span>)}</div></article>})}</div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <div className="section-heading reveal"><p className="eyebrow">03 / EXPERIENCE & EDUCATION</p><h2>Where I've <span className="gradient-text">grown.</span></h2></div>
          <div className="timeline">
            <article className="timeline-item reveal"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><span className="timeline-type">INTERNSHIP</span><h3>Full Stack Development Intern</h3><h4>Wingroo</h4></div><span className="date-pill">July 2026 – Present</span></div><ul><li>Working on frontend development tasks using HTML, CSS and JavaScript.</li><li>Gaining practical exposure to full-stack concepts and development workflows.</li><li>Strengthening Python fundamentals through coding tasks and technical training.</li></ul></div></article>
            <article className="timeline-item reveal"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><span className="timeline-type">INTERNSHIP</span><h3>Python Intern</h3><h4>i mak Software Technologies</h4></div><span className="date-pill">2024</span></div><ul><li>Practiced Python fundamentals through coding exercises and programs.</li><li>Built understanding of syntax, variables, data types, conditionals, loops and functions.</li></ul></div></article>
            <article className="timeline-item reveal"><div className="timeline-marker"><GraduationCap size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><span className="timeline-type">EDUCATION</span><h3>B.E. Computer Science and Engineering</h3><h4>Sri Sai Ranganathan Engineering College (Autonomous)</h4></div><span className="date-pill">2023 – 2027</span></div><p className="timeline-note">CGPA: 8.1</p></div></article>
          </div>
          <div className="cert-block reveal"><div><p className="eyebrow">LEARNING & CERTIFICATIONS</p><h3>Learning beyond the classroom.</h3></div><div className="cert-list">{certifications.map((c,i)=><div className="cert-item" key={i}><span>0{i+1}</span>{c}<ChevronRight size={16}/></div>)}</div></div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading reveal"><p className="eyebrow">04 / SELECTED WORK</p><h2>Things I've <span className="gradient-text">built.</span></h2><p className="section-subtitle">A selection of projects where I've practiced, experimented and learned by building.</p></div>
          <div className="projects-grid">{projects.map(project=><article className={`project-card reveal ${project.featured ? 'featured-project' : ''}`} key={project.number}><div className="project-top"><span className="project-number">{project.number} / PROJECT</span><span className="project-type">{project.type}</span></div><div className="project-art project-art-real">{project.screenshot ? <img className="project-screenshot" src={project.screenshot} alt={`${project.name} project screenshot`} /> : <div className="art-window"><div className="window-dots"><i/><i/><i/></div><div className="art-content"><div className="art-sidebar"/><div className="art-main"><span/><span/><span/><div className="art-boxes"><i/><i/><i/></div></div></div></div>}</div><div className="project-info"><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div><div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15}/></a>}<a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={15}/></a></div></div></article>)}</div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-heading reveal"><p className="eyebrow">05 / GET IN TOUCH</p><h2>Have an opportunity?<br/><span className="gradient-text">Let's talk.</span></h2><p className="section-subtitle">I'm interested in entry-level software development opportunities, collaborations and meaningful projects.</p></div><div className="contact-card reveal"><div><span className="contact-label">EMAIL ME AT</span><a className="email-link" href="mailto:Bhavadharini.2505@gmail.com">Bhavadharini.2505@gmail.com <ArrowUpRight size={20}/></a></div><div className="contact-actions"><a href="mailto:Bhavadharini.2505@gmail.com" className="button button-primary">Send an email <Send size={16}/></a><a href="https://www.linkedin.com/in/bhavadharani-mm-32023a294/" target="_blank" rel="noreferrer" className="button button-ghost">LinkedIn <Linkedin size={16}/></a></div></div><div className="contact-meta reveal"><span><MapPin size={15}/> Coimbatore, Tamil Nadu, India</span><span><Phone size={15}/> +91 9500133716</span></div></div></section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">B.</span><span>BHAVADHARINI<span className="brand-dot">.</span></span></a><span>Designed & built with care by Bhavadharini M M</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
