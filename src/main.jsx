import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Menu, X, Code2, Database, Monitor, BriefcaseBusiness, GraduationCap,
  ExternalLink, Download, Send, Sparkles, Terminal, CheckCircle2
} from "lucide-react";
import "./styles.css";

const email = "saranysaranyasakthi2@gmail.com";
const github = "https://github.com/saransakthi-dev";
const linkedin = "https://www.linkedin.com/in/saranyasakthi-saranya-56a764292";

const skills = [
  { title: "Languages", items: ["Python", "C", "JavaScript (ES6)"], icon: Code2 },
  { title: "Frontend", items: ["HTML5", "CSS3", "React.js"], icon: Monitor },
  { title: "Backend", items: ["Flask", "FastAPI", "REST APIs"], icon: Terminal },
  { title: "Databases", items: ["MySQL", "MongoDB", "SQLite"], icon: Database },
  { title: "Tools & Libraries", items: ["Git", "GitHub", "VS Code", "BeautifulSoup", "Requests", "Axios", "Scikit-learn", "Chart.js"], icon: Sparkles },
];

const projects = [
  {
    number: "01",
    title: "AI-Based Price Comparison Web Scraper",
    type: "Web Application · Machine Learning",
    description: "A web application that compares product prices across e-commerce platforms and collects product information through web scraping.",
    features: ["Linear Regression price prediction", "Authentication and wishlist", "Price history tracking", "Responsive interface"],
    stack: ["React.js", "Flask", "Python", "SQLite", "BeautifulSoup", "Scikit-learn", "Chart.js"],
    tag: "Featured project",
  },
  {
    number: "02",
    title: "Website Blocker Using Python",
    type: "Desktop Application",
    description: "A desktop GUI application designed to block unwanted websites and store blocked-site information in a MySQL database.",
    features: ["Desktop GUI", "Website blocking", "MySQL data storage"],
    stack: ["Python", "Tkinter", "MySQL"],
    tag: "Python project",
  },
  {
    number: "03",
    title: "Staff Attendance Management System",
    type: "Internship · Full Stack Development",
    description: "Worked on a staff attendance management system during a Full Stack Development internship, building responsive React interfaces and connecting them to backend APIs.",
    features: ["Responsive React interfaces", "Frontend and FastAPI integration", "REST API development", "MySQL database work"],
    stack: ["React.js", "FastAPI", "MySQL", "REST APIs"],
    tag: "Internship experience",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

function SectionHeading({ eyebrow, title, subtitle }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [notice, setNotice] = useState("");

  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setNotice("Please complete every field before sending.");
      return;
    }
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!valid) {
      setNotice("Please enter a valid email address.");
      return;
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with the message prepared. Send it there to complete delivery.");
  };

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Saranya home"><span className="brand-mark">S.</span><span>SARANYA<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={reveal}>
            <div className="availability"><span className="pulse-dot"/> OPEN TO LEARNING & OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Saranya <span>S.</span></h1>
            <div className="hero-role"><span className="role-line"/> MCA Student <b>·</b> Aspiring Full Stack Developer</div>
            <p className="hero-description">I enjoy building practical software solutions, creating responsive interfaces, and connecting applications with reliable backend services.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17}/></a>
              <a className="button button-ghost" href="/Saranya_Resume.pdf" download><Download size={16}/> Download CV</a>
            </div>
            <div className="social-row">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <a href={`mailto:${email}`} aria-label="Email"><Mail size={18}/></a>
              <span className="social-divider"/>
              <span className="location"><MapPin size={14}/> Salem, Tamil Nadu, India</span>
            </div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0, scale:.94}} animate={{opacity:1, scale:1}} transition={{duration:.8}}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="photo-frame"><img src="/profile.jpg" alt="Portrait of Saranya S"/></div>
          <div className="floating-card code-card"><span className="card-icon"><Code2 size={17}/></span><div><strong>Build</strong><small>with purpose</small></div></div>
          <div className="floating-card stack-card"><span className="tiny-status"/> <div><strong>Full Stack</strong><small>Developer in progress</small></div></div>
          <div className="hero-index">01 <span>/ 05</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading eyebrow="A LITTLE INTRODUCTION" title={<>About <span>me.</span></>} subtitle="Curious by nature. Focused on building useful things with code."/>
        <div className="about-grid">
          <motion.div className="about-card glass-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true}}>
            <span className="quote-mark">“</span>
            <p className="about-lead">I’m an MCA student with a foundation in Python, full-stack development, web technologies, and database management.</p>
            <p className="muted">Through internships and academic projects, I have gained hands-on experience building responsive interfaces, REST APIs, and database-backed applications. I’m interested in developing practical software solutions and solving real-world problems.</p>
            <div className="about-signature">Saranya S <span>— Developer in progress</span></div>
          </motion.div>
          <div className="about-facts">
            <div className="fact-card"><span className="fact-icon"><GraduationCap/></span><div><small>Currently pursuing</small><strong>Master of Computer Applications</strong><p>Periyar University · 2025–2027</p></div></div>
            <div className="fact-card"><span className="fact-icon"><Code2/></span><div><small>Core interest</small><strong>Full Stack Development</strong><p>Frontend · Backend · Databases</p></div></div>
            <div className="fact-card"><span className="fact-icon"><MapPin/></span><div><small>Based in</small><strong>Salem, Tamil Nadu</strong><p>India</p></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Technical <span>skills.</span></>} subtitle="Tools and technologies I have worked with through projects and learning."/>
        <div className="skills-grid">
          {skills.map((group, i) => <motion.div className="skill-card" key={group.title} initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal} transition={{delay:i*.06}}>
            <div className="skill-card-top"><span className="skill-icon"><group.icon size={20}/></span><span className="skill-count">0{i+1}</span></div>
            <h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div>
          </motion.div>)}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Projects & <span>practice.</span></>} subtitle="A selection of academic and internship work that reflects my development journey."/>
        <div className="projects-list">
          {projects.map((project, i) => <motion.article className="project-card" key={project.number} initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}>
            <div className="project-number">{project.number}</div>
            <div className="project-main">
              <div className="project-meta"><span>{project.tag}</span><small>{project.type}</small></div>
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="project-features">{project.features.map(f=><span key={f}><CheckCircle2 size={14}/>{f}</span>)}</div>
              <div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
            </div>
            <div className="project-arrow"><ArrowUpRight size={22}/></div>
          </motion.article>)}
        </div>
        <p className="project-note">Project repository and live-demo links can be added when the corresponding public URLs are available.</p>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <SectionHeading eyebrow="WHERE I'VE LEARNED" title={<>Experience & <span>education.</span></>} subtitle="Learning through academic study, internships, and hands-on work."/>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
            <div className="timeline-content"><div className="timeline-top"><span className="timeline-type">INTERNSHIP</span><span className="timeline-date">2026</span></div><h3>Full Stack Development Intern</h3><h4>Tech Scube</h4><p>Built responsive interfaces with React.js, integrated the frontend with a FastAPI backend, worked with MySQL, and developed REST APIs for a Staff Attendance Management System.</p></div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
            <div className="timeline-content"><div className="timeline-top"><span className="timeline-type">INTERNSHIP</span><span className="timeline-date">May 2024</span></div><h3>UI/UX Design Intern</h3><h4>Oduga Tech</h4><p>Designed responsive UI layouts, created interactive prototypes, and worked on improving interface usability.</p></div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={18}/></div>
            <div className="timeline-content"><div className="timeline-top"><span className="timeline-type">POSTGRADUATE</span><span className="timeline-date">2025 — 2027</span></div><h3>Master of Computer Applications</h3><h4>Periyar University</h4><p>Currently pursuing MCA, strengthening foundations in computer applications and software development.</p></div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={18}/></div>
            <div className="timeline-content"><div className="timeline-top"><span className="timeline-type">UNDERGRADUATE</span><span className="timeline-date">Completed</span></div><h3>Bachelor of Computer Applications</h3><h4>Salem Kongunaadu Arts and Science College for Women · Periyar University</h4><p>Built a foundation in computer applications and programming.</p></div>
          </div>
        </div>
      </section>

      <section className="section-wrap credentials-section">
        <div className="credentials-panel">
          <div><span className="eyebrow">BEYOND THE CLASSROOM</span><h2>Certifications & <span>activities.</span></h2><p>Continuously learning and contributing beyond academic coursework.</p></div>
          <div className="credential-list">
            <div><span className="credential-icon"><CheckCircle2/></span><p><strong>NPTEL — The Joy of Computing</strong><small>65%</small></p></div>
            <div><span className="credential-icon"><CheckCircle2/></span><p><strong>Diploma in Programming Language</strong><small>Certification</small></p></div>
            <div><span className="credential-icon"><CheckCircle2/></span><p><strong>Full Stack Development Internship Certificate</strong><small>Professional learning</small></p></div>
            <div><span className="credential-icon"><CheckCircle2/></span><p><strong>NSS Volunteer</strong><small>Community service and social awareness activities</small></p></div>
          </div>
        </div>
      </section>

      <section className="section-wrap resume-section">
        <div className="resume-banner">
          <div className="resume-symbol"><Download size={25}/></div>
          <div><span className="eyebrow">WANT THE DETAILS?</span><h2>Let’s put my experience <span>on paper.</span></h2><p>Download my resume for a concise overview of my education, skills, and experience.</p></div>
          <a className="button button-primary" href="/Saranya_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> View Resume <ArrowUpRight size={16}/></a>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <SectionHeading eyebrow="GET IN TOUCH" title={<>Have a project or opportunity <span>in mind?</span></>} subtitle="I’m open to connecting, learning, and discussing opportunities."/>
        <div className="contact-grid">
          <div className="contact-info">
            <a className="contact-item" href={`mailto:${email}`}><span><Mail/></span><div><small>EMAIL ME</small><strong>{email}</strong></div><ArrowUpRight size={17}/></a>
            <a className="contact-item" href={linkedin} target="_blank" rel="noreferrer"><span><Linkedin/></span><div><small>LINKEDIN</small><strong>Connect professionally</strong></div><ArrowUpRight size={17}/></a>
            <a className="contact-item" href={github} target="_blank" rel="noreferrer"><span><Github/></span><div><small>GITHUB</small><strong>Explore my repositories</strong></div><ArrowUpRight size={17}/></a>
            <div className="contact-location"><MapPin size={16}/> Salem, Tamil Nadu, India</div>
          </div>
          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-row"><label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name" required/></label><label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required/></label></div>
            <label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="What would you like to discuss?" required/></label>
            <label>Message<textarea rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..." required/></label>
            <button className="button button-primary submit-button" type="submit">Prepare email <Send size={16}/></button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
            <p className="form-hint">This form opens your default email app with your message prepared; it does not send automatically.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <a className="brand" href="#home"><span className="brand-mark">S.</span><span>SARANYA<span className="brand-dot">.</span></span></a>
      <p>Designed & built with care by Saranya S.</p>
      <div className="footer-right"><span>© {new Date().getFullYear()} Saranya S</span><a href="#home">Back to top ↑</a></div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
