import { useEffect, useRef, useState } from "react";
import "@/App.css";
import axios from "axios";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, Check, ChevronDown, Instagram, Menu, Play, X } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const imageUrls = {
  hero: "https://images.unsplash.com/photo-1559941003-4f656f95b734?auto=format&fit=crop&w=1800&q=88",
  chef: "https://images.unsplash.com/photo-1681270543584-8e541a1bb056?auto=format&fit=crop&w=1000&q=88",
  dining: "https://images.unsplash.com/photo-1741852197045-cc35920a3aa0?auto=format&fit=crop&w=1100&q=88",
  barista: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=88",
};

const reveal = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };

const BrandMark = () => <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 34 34"><path d="M17 2.5 29 9.4v15.2L17 31.5 5 24.6V9.4L17 2.5Z"/><path d="m11 12 6-3.5 6 3.5-6 3.5-6-3.5Zm0 7 6 3.5 6-3.5"/></svg></span>;

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [error, setError] = useState("");
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let rafId;
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
    rafId = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(rafId); lenis.destroy(); };
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const submitWaitlist = async (event) => {
    event.preventDefault(); setError("");
    if (!email || !business) { setError("Please add your email and venue name."); return; }
    try { await axios.post(`${API}/waitlist`, { email, business }); setSubmitted(true); }
    catch (err) { setError("Something went wrong. Please try again."); }
  };

  return (
    <div className="site-shell">
      <nav className="nav" data-testid="main-navigation">
        <button className="brand" data-testid="brand-home-button" onClick={() => scrollTo("top")}><BrandMark /><span>L&apos;ATELIER<br /><em>NOIR</em></span></button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <button data-testid="nav-services-link" onClick={() => scrollTo("services")}>Services</button><button data-testid="nav-origin-link" onClick={() => scrollTo("origin")}>Our origin</button><button data-testid="nav-stories-link" onClick={() => scrollTo("stories")}>Stories</button>
        </div>
        <button className="nav-cta" data-testid="nav-waitlist-button" onClick={() => scrollTo("waitlist")}>Join the waitlist <ArrowUpRight size={15} /></button>
        <button className="menu-toggle" data-testid="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <main id="top">
        <section className="hero" ref={heroRef} data-testid="hero-section">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial="hidden" animate="visible" variants={reveal}>A new ritual for hospitality <span>✦</span> 01—04</motion.p>
            <h1 className="hero-title" aria-label="The art of the everyday table"><span className="line-mask"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.22, duration: 1, ease: [0.76, 0, 0.24, 1] }}>The art of</motion.span></span><span className="line-mask"><motion.span className="italic-line" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.38, duration: 1, ease: [0.76, 0, 0.24, 1] }}>the everyday</motion.span></span><span className="line-mask"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.54, duration: 1, ease: [0.76, 0, 0.24, 1] }}>table<span className="gold-dot">.</span></motion.span></span></h1>
            <motion.p className="hero-intro" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.9 }}>A considered operating system for the places that feed the soul. Built for the brave few creating a more beautiful way to gather.</motion.p>
            <motion.button className="round-cta" data-testid="hero-waitlist-button" onClick={() => scrollTo("waitlist")} initial="hidden" animate="visible" variants={reveal} transition={{ delay: 1.1 }}><span>Reserve your<br />place</span><ArrowUpRight size={20} /></motion.button>
          </div>
          <motion.div className="hero-visual" style={reduceMotion ? {} : { y: imageY }}><img src={imageUrls.hero} alt="Warmly lit artisanal restaurant interior" data-testid="hero-image" /><div className="hero-stamp"><span>Since<br />2024</span><svg viewBox="0 0 100 100"><path id="circlePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" fill="none"/><text><textPath href="#circlePath">L&apos;ATELIER NOIR · HOSPITALITY · </textPath></text></svg><Play size={14} fill="currentColor" /></div></motion.div>
          <div className="hero-foot"><span>Scroll to discover</span><ChevronDown size={16} /><span className="hero-index">01 / 04</span></div>
        </section>

        <div className="marquee" data-testid="editorial-marquee"><div>Make room for wonder <span>✦</span> Feed the feeling <span>✦</span> Make room for wonder <span>✦</span> Feed the feeling <span>✦</span></div></div>

        <section className="services section-wrap" id="services" data-testid="services-section"><motion.div className="section-heading" whileInView="visible" initial="hidden" viewport={{ once: true, amount: 0.3 }} variants={reveal}><p className="eyebrow">The quiet advantage <span>02—04</span></p><h2>Less admin.<br /><em>More alchemy.</em></h2><p className="section-note">The invisible layer behind an unforgettable place. L&apos;Atelier turns a thousand moving pieces into one graceful rhythm.</p></motion.div><div className="bento-grid">
          {[{n:"01", title:"A table, held.", text:"Reservation intelligence that protects the magic of your room—and your margins.", img:imageUrls.dining, cls:"bento-large"},{n:"02", title:"The pulse of service.", text:"A beautiful, calm POS built around how your team actually moves.", img:imageUrls.chef, cls:"bento-tall"},{n:"03", title:"Know your regulars.", text:"A living guest book that makes every return feel like coming home.", img:imageUrls.barista, cls:"bento-small"}].map((item) => <motion.article className={`bento-card ${item.cls}`} key={item.n} whileInView="visible" initial="hidden" viewport={{ once: true, amount: 0.2 }} variants={reveal}><img src={item.img} alt={item.title} /><div className="bento-overlay"><span>{item.n}</span><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={18} /></div></motion.article>)}
        </div></section>

        <section className="origin section-wrap" id="origin" data-testid="origin-section"><motion.div className="origin-photo" whileInView={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.94 }} transition={{ duration: 1.1 }} viewport={{ once: true }}><img src={imageUrls.chef} alt="Chef finishing a beautiful dish" /><span className="photo-label">A little more<br /><em>human</em></span></motion.div><motion.div className="origin-copy" whileInView="visible" initial="hidden" viewport={{ once: true }} variants={reveal}><p className="eyebrow">Our origin <span>03—04</span></p><h2>Good places<br /><em>feel different.</em></h2><p>We built L&apos;Atelier for the people who notice. The chef who stays after close to perfect one last sauce. The barista who knows your order before you sit down. The host who remembers your anniversary.</p><p>Technology should protect that feeling—not get in its way.</p><button className="text-link" data-testid="origin-story-button" onClick={() => scrollTo("stories")}>Read our story <ArrowUpRight size={16} /></button></motion.div></section>

        <section className="stories section-wrap" id="stories" data-testid="stories-section"><div className="stories-head"><p className="eyebrow">In good company <span>04—04</span></p><h2>Words from<br /><em>the room.</em></h2></div><div className="quote-card"><div className="quote-mark">“</div><blockquote>It feels less like software and more like having another brilliant person on the team. Quietly making everything better.</blockquote><div className="quote-by"><span className="avatar">AM</span><span><strong>Amelia Moreau</strong><small>Founder, Ruelle Café — Paris</small></span></div><div className="quote-count">01 <span>/ 03</span></div></div></section>

        <section className="waitlist" id="waitlist" data-testid="waitlist-section"><div className="waitlist-inner"><p className="eyebrow">Come on in <span>✦</span></p><h2>Leave room<br /><em>at the table.</em></h2><p className="waitlist-copy">We’re opening L’Atelier to a small circle of independent cafes and restaurants first. Tell us where you are building something beautiful.</p>{submitted ? <div className="success-state" data-testid="waitlist-success"><Check size={28} /><h3>You’re on the list.</h3><p>We’ll be in touch soon. Until then, keep making room for wonder.</p></div> : <form onSubmit={submitWaitlist} className="waitlist-form" data-testid="waitlist-form"><label><span>01 / Your email</span><input data-testid="waitlist-email-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourplace.com" /></label><label><span>02 / Your venue</span><input data-testid="waitlist-business-input" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="The name of your place" /></label>{error && <p className="form-error" data-testid="waitlist-error">{error}</p>}<button className="submit-button" data-testid="waitlist-submit-button" type="submit">Join the waitlist <ArrowUpRight size={18} /></button></form>}</div></section>
      </main>
      <footer className="footer"><button className="brand footer-brand" data-testid="footer-brand-button" onClick={() => scrollTo("top")}><BrandMark /><span>L&apos;ATELIER<br /><em>NOIR</em></span></button><p>For people who make<br />places worth returning to.</p><div className="footer-links"><span>© 2024 L&apos;Atelier Noir</span><a href="mailto:hello@atelier-noir.example" data-testid="footer-email-link">Get in touch <ArrowUpRight size={14} /></a><a href="https://instagram.com" target="_blank" rel="noreferrer" data-testid="footer-instagram-link"><Instagram size={14} /> Instagram</a></div></footer>
    </div>
  );
};

function App() {
  return (
    <Home />
  );
}

export default App;
