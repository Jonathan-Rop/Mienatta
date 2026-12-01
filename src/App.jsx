import React, { useState } from 'react';
import { ArrowUpRight, Menu, X, Globe2, Handshake, Microscope, Truck, Factory, Mail, Phone, MapPin, ArrowRight, Linkedin, Send } from 'lucide-react';
import { company, sectors, services } from './data';

const navItems = [
  ['About', '#about'], ['Services', '#services'], ['Sectors', '#sectors'], ['Our approach', '#approach'], ['Contact', '#contact']
];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <a className="brand" href="#home" aria-label={`${company.name} home`}>
      <span className="brand-mark">M<span>.</span></span>
      <span className="brand-name">{company.shortName}<small>LIMITED</small></span>
    </a>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15}/></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Eyebrow({ children }) { return <div className="eyebrow"><span />{children}</div>; }

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-grid" />
    <div className="hero-content">
      <Eyebrow>KENYA · AFRICA · THE WORLD</Eyebrow>
      <h1>Connecting ideas<br/>to <em>opportunity.</em></h1>
      <p className="hero-lead">We build international business partnerships and bring innovative technologies closer to the markets and communities that need them.</p>
      <div className="hero-actions">
        <a className="button button-light" href="#about">Discover Mienatta <ArrowUpRight size={17}/></a>
        <a className="text-link light-link" href="#contact">Explore a partnership <ArrowRight size={17}/></a>
      </div>
    </div>
    <div className="hero-aside">
      <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
      <div className="hero-symbol"><Globe2 size={76} strokeWidth={1}/><span className="symbol-dot dot-a"/><span className="symbol-dot dot-b"/></div>
      <div className="hero-note"><span className="note-line"/>Building pathways for<br/><strong>shared progress.</strong></div>
    </div>
    <div className="hero-bottom"><span>01 / 05</span><span>STRATEGIC PARTNERSHIPS & TECHNOLOGY DEVELOPMENT</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>;
}

function Intro() {
  return <section className="intro section-pad" id="about">
    <div className="intro-label"><Eyebrow>WHO WE ARE</Eyebrow><span className="side-index">01 — ABOUT</span></div>
    <div className="intro-main">
      <h2>An emerging Kenyan enterprise with a <em>global outlook.</em></h2>
      <div className="intro-columns">
        <p className="large-copy">Mienatta Limited is focused on creating meaningful connections between international businesses, technology innovators and opportunities across Kenya and the wider African market.</p>
        <div><p>We work across sectors to identify promising technologies, develop commercial relationships and support the movement of products, expertise and ideas into new markets.</p><p>Our ambition is to be a trusted local partner for organisations seeking to enter, grow and build long-term value in Africa — with a commitment to innovation, collaboration and sustainable market development.</p></div>
      </div>
    </div>
  </section>;
}

function StatsBand() {
  return <section className="stats-band">
    <div><span className="stat-icon"><Globe2/></span><strong>Global</strong><small>Partnership outlook</small></div>
    <div><span className="stat-icon"><Handshake/></span><strong>Connected</strong><small>Business relationships</small></div>
    <div><span className="stat-icon"><Microscope/></span><strong>Future-focused</strong><small>Technology & innovation</small></div>
    <div><span className="stat-icon"><Factory/></span><strong>Locally grounded</strong><small>African market development</small></div>
  </section>;
}

function Services() {
  return <section className="services section-pad" id="services">
    <div className="section-heading"><div><Eyebrow>WHAT WE DO</Eyebrow><h2>Turning potential<br/>into <em>progress.</em></h2></div><p>From the first introduction to long-term market development, we help shape partnerships that create practical opportunities.</p></div>
    <div className="service-list">{services.map(([n, title, desc]) => <article className="service-row" key={n}>
      <span className="service-number">{n}</span><h3>{title}</h3><p>{desc}</p><ArrowUpRight className="service-arrow"/>
    </article>)}</div>
  </section>;
}

function Sectors() {
  return <section className="sectors section-pad" id="sectors">
    <div className="section-heading sectors-heading"><div><Eyebrow>OUR AREAS OF INTEREST</Eyebrow><h2>Broad horizons.<br/><em>Focused opportunity.</em></h2></div><p>Our approach is intentionally cross-sector. We remain open to emerging industries and technologies that can deliver value in African markets.</p></div>
    <div className="sector-grid">{sectors.map((s, i) => <article className="sector-card" key={s.number}>
      <div className="sector-top"><span>{s.number}</span><span className="sector-cross">↗</span></div>
      <div className="sector-art" aria-hidden="true"><div className={`art-orb art-${i+1}`}></div><div className="art-ring"></div></div>
      <h3>{s.title}</h3><p>{s.description}</p>
      <div className="tags">{s.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </article>)}</div>
  </section>;
}

function Approach() {
  const steps = [
    ['01', 'Discover', 'Understand the technology, the opportunity and the needs of the target market.'],
    ['02', 'Connect', 'Bring together manufacturers, innovators, institutions and relevant local stakeholders.'],
    ['03', 'Develop', 'Shape practical routes to market, distribution relationships and collaboration models.'],
    ['04', 'Grow', 'Work towards sustainable market presence, localisation and long-term value creation.'],
  ];
  return <section className="approach section-pad" id="approach">
    <div className="approach-intro"><Eyebrow>HOW WE WORK</Eyebrow><h2>From introduction<br/>to <em>impact.</em></h2><p>We believe successful international partnerships are built on local understanding, clear objectives and a long-term view.</p></div>
    <div className="steps">{steps.map(([n, title, desc]) => <div className="step" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
  </section>;
}

function Partnership() {
  return <section className="partnership">
    <div className="partnership-text"><Eyebrow>BUILT FOR COLLABORATION</Eyebrow><h2>Good partnerships<br/>move <em>markets forward.</em></h2><p>We welcome conversations with international manufacturers, technology companies, investors, research institutions and local distribution partners looking to explore opportunities in Kenya and Africa.</p><a className="button button-light" href="#contact">Start a conversation <ArrowUpRight size={17}/></a></div>
    <div className="partnership-visual"><div className="big-circle"><span>MIENATTA</span><div className="circle-inner">KENYA<br/><b>↔</b><br/>THE WORLD</div></div><div className="visual-caption">LOCAL KNOWLEDGE<br/>INTERNATIONAL CONNECTIONS</div></div>
  </section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', organisation: '', message: '' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Partnership enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.organisation}\n\n${form.message}`);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };
  return <section className="contact section-pad" id="contact">
    <div className="contact-left"><Eyebrow>LET'S CONNECT</Eyebrow><h2>Have an opportunity<br/>in mind? <em>Let's talk.</em></h2><p>Whether you represent an established manufacturer, an emerging technology company or a local institution, we would be glad to hear from you.</p>
      <div className="contact-details">
        <a href={`mailto:${company.email}`}><Mail size={18}/><span><small>EMAIL US</small>{company.email}</span></a>
        <a href={`tel:${company.phone.replaceAll(' ', '')}`}><Phone size={18}/><span><small>CALL US</small>{company.phone}</span></a>
        <div><MapPin size={18}/><span><small>OUR BASE</small>{company.location}</span></div>
      </div>
    </div>
    <form className="contact-form" onSubmit={submit}>
      <h3>Send an enquiry</h3><p>Tell us a little about what you're exploring.</p>
      <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Full name" required/></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" required/></label>
      <label>Organisation <span>(optional)</span><input name="organisation" value={form.organisation} onChange={update} placeholder="Company or institution"/></label>
      <label>How can we collaborate?<textarea name="message" value={form.message} onChange={update} placeholder="Share a brief outline of your enquiry..." rows="4" required/></label>
      <button className="button button-dark" type="submit">Send enquiry <Send size={16}/></button>
      <small className="form-note">This form opens your email application with the details ready to send.</small>
    </form>
  </section>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">M<span>.</span></span><span className="brand-name">{company.shortName}<small>LIMITED</small></span></a><p>{company.tagline}<br/>Building connections for a more innovative Africa.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span><span>NAIROBI, KENYA</span><span>PARTNERSHIPS · INNOVATION · PROGRESS</span></div></footer>;
}

export default function App() {
  return <><Header/><main><Hero/><Intro/><StatsBand/><Services/><Sectors/><Approach/><Partnership/><Contact/></main><Footer/></>;
}