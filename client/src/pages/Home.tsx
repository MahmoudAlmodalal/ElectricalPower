/** Gridline Verde / Swiss industrial editorial / warm ivory + ink + Volt Lime / asymmetric grid / Voltline annotations. */
import { useEffect, useRef, useState } from "react";
import { Activity, ArrowRight, ArrowUpRight, BatteryCharging, Check, Factory, Github, Grid2X2, LineChart, Menu, Power, RadioTower, ShieldCheck, Sparkles, X } from "lucide-react";
import { VoltLogo } from "@/components/VoltLogo";

const solutionCards = [
  { number: "01", icon: Grid2X2, title: "Map the whole grid", text: "Turn scattered assets into one readable operating picture, from the substation to the final load.", accent: "Voltline mapping" },
  { number: "02", icon: LineChart, title: "Read the next peak", text: "See where demand is moving before it becomes an outage, a cost spike, or a missed opportunity.", accent: "Forward signals" },
  { number: "03", icon: BatteryCharging, title: "Balance with intent", text: "Coordinate storage, solar, and flexible loads with a control layer people can trust.", accent: "Dispatch clarity" },
];
const bars = [
  { label: "NORTH", value: 86, tone: "lime" }, { label: "CENTRAL", value: 62, tone: "stone" },
  { label: "SOUTH", value: 74, tone: "lime" }, { label: "EAST", value: 48, tone: "stone" },
];

const assetUrl = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement-bar"><div className="container announcement-bar__inner"><span className="status-dot" aria-hidden="true" /><span>Illustrative view of four operating zones</span><span className="announcement-bar__tag">SAMPLE SIGNAL</span></div></div>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
        onKeyDown={(event) => {
          if (menuOpen && event.key === "Escape") {
            closeMenu();
            menuToggle.current?.focus();
          }
        }}
      >
        <div className="container site-header__inner">
          <a className="brand-link" href="#top" aria-label="VoltGrid Energy home"><VoltLogo /></a>
          <button ref={menuToggle} className="menu-toggle" type="button"
            aria-controls="primary-navigation" aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="primary-navigation" className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Primary navigation">
            <a href="#solutions" onClick={closeMenu}>Solutions</a><a href="#signal" onClick={closeMenu}>Signal room</a><a href="#approach" onClick={closeMenu}>Our approach</a><a href="#github" onClick={closeMenu}>Build notes</a><a className="mobile-nav-cta" href="#contact" onClick={closeMenu}>Talk to the grid</a>
          </nav>
          <div className="site-header__actions"><a className="header-link" href="#contact">Talk to the grid <ArrowUpRight size={15} /></a></div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-heading"><div className="hero-grid" aria-hidden="true" /><div className="container hero-section__inner">
          <div className="hero-section__copy"><p className="eyebrow"><span className="eyebrow-line" /> ELECTRIC POWER / 01</p><h1 id="hero-heading">Make every<br /><em>kilowatt</em><br />answerable.</h1><p className="hero-lede">VoltGrid turns complex power networks into clear operating signals — so the people responsible for tomorrow's energy can move today.</p><div className="hero-actions"><a className="button button--lime" href="#signal">Explore the signal room <ArrowRight size={16} /></a><a className="text-button" href="#approach">See how it works <span className="text-button__arrow">↘</span></a></div><div className="hero-footnote"><span>BUILT FOR THE PEOPLE WHO KEEP POWER MOVING</span><span className="hero-footnote__code">VGE / 2026</span></div></div>
          <div className="hero-section__visual"><div className="hero-image-frame"><img src={assetUrl("voltgrid-hero.png")} alt="Electrical transmission infrastructure at first light" /><div className="image-stamp image-stamp--top">FIELD NOTE <span>004</span></div><div className="image-stamp image-stamp--bottom"><Power size={12} /> SAMPLE SIGNAL</div></div><div className="hero-section__caption"><span>01° 22' 48" N</span><span>04 / GRID OBSERVATION</span></div></div>
        </div><div className="hero-rail" aria-hidden="true"><span>01</span><span className="hero-rail__line" /><span>04</span></div></section>

        <section className="manifesto-section" id="approach" aria-labelledby="manifesto-heading"><div className="container manifesto-section__inner"><div className="manifesto-section__label"><span className="section-index">02</span><span className="vertical-label">THE NEW GRID STANDARD</span></div><div className="manifesto-section__content"><p className="eyebrow eyebrow--dark"><span className="eyebrow-line" /> THE VOLTGRID POINT OF VIEW</p><h2 id="manifesto-heading">A grid you can <span>read</span><br />is a grid you can shape.</h2><div className="manifesto-section__lower"><p>Energy is no longer a line from source to switch. It is a living system of demand, storage, generation, and choice. We build the operating layer that makes those relationships visible.</p><a className="arrow-link" href="#solutions">Our operating principles <ArrowUpRight size={18} /></a></div></div></div></section>

        <section className="solutions-section" id="solutions" aria-labelledby="solutions-heading"><div className="container"><div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" /> OPERATING SYSTEM / 02</p><h2 id="solutions-heading">Clarity at every<br /><em>connection.</em></h2></div><p className="section-intro">Three ways we help power teams move from watching the grid to shaping what comes next.</p></div><div className="solution-list">{solutionCards.map(({ number, icon: Icon, title, text, accent }) => <article className="solution-card" key={number}><div className="solution-card__meta"><span>{number}</span><span className="solution-card__accent">{accent}</span></div><div className="solution-card__icon"><Icon size={22} strokeWidth={1.6} /></div><h3>{title}</h3><p>{text}</p><a className="solution-card__link" href="#contact" aria-label={`Learn more about ${title}`}><ArrowUpRight size={17} /></a></article>)}</div></div></section>

        <section className="signal-section" id="signal" aria-labelledby="signal-heading"><div className="signal-section__texture" aria-hidden="true" /><div className="container signal-section__inner"><div className="signal-section__copy"><p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> SIGNAL ROOM / DEMO VIEW</p><h2 id="signal-heading">See the load.<br /><em>Shape the next move.</em></h2><p>One calm, visual layer for the information that matters now: where demand is building, where capacity is free, and where your next decision has the most leverage.</p><div className="signal-section__list"><div><span className="signal-check"><Check size={13} /></span><span>Instant zone-level visibility</span></div><div><span className="signal-check"><Check size={13} /></span><span>Human-readable operating cues</span></div><div><span className="signal-check"><Check size={13} /></span><span>Decisions that leave a trace</span></div></div><a className="button button--outline-light" href="#contact">Request a signal review <ArrowUpRight size={16} /></a></div><div className="signal-dashboard" role="img" aria-label="Illustrative VoltGrid signal room dashboard showing load by zone"><div className="signal-dashboard__topline"><span><span className="status-dot status-dot--lime" /> GRID VIEW / SAMPLE</span><span>14:32:08 UTC</span></div><div className="signal-dashboard__main"><div className="signal-dashboard__headline"><span>ACTIVE LOAD</span><strong>68.4 <small>MW</small></strong><span className="trend-up">+4.8% ↗</span></div><div className="signal-bars">{bars.map((bar) => <div className="signal-bar-row" key={bar.label}><span>{bar.label}</span><div className="signal-bar-track"><div className={`signal-bar-fill signal-bar-fill--${bar.tone}`} style={{ width: `${bar.value}%` }} /></div><strong>{bar.value}%</strong></div>)}</div></div><div className="signal-dashboard__footer"><span><Activity size={14} /> FLOW NOMINAL</span><span>PEAK WINDOW / 17:00–19:00</span></div></div></div></section>

        <section className="field-section" aria-labelledby="field-heading"><div className="container field-section__inner"><div className="field-section__image-wrap"><img src={assetUrl("voltgrid-control-room.jpg")} alt="Electrical control room with a live status indicator" /><span className="image-caption">CONTROL ROOM / 02</span></div><div className="field-section__copy"><p className="eyebrow"><span className="eyebrow-line" /> FROM THE FIELD</p><h2 id="field-heading">The best tools<br />feel like <em>good judgment.</em></h2><p>We design for the moment before action: when someone needs the right context, not another wall of information. Every VoltGrid view is built to bring the signal forward and the noise back.</p><div className="field-section__facts"><div><strong>04</strong><span>signal layers<br />in one view</span></div><div><strong>01</strong><span>operating language<br />across teams</span></div></div></div></div></section>

        <section className="principles-section" aria-labelledby="principles-heading"><div className="container principles-section__inner"><div className="principles-section__intro"><p className="eyebrow eyebrow--dark"><span className="eyebrow-line" /> WHY VOLTGRID</p><h2 id="principles-heading">Built for a<br /><em>changing current.</em></h2></div><div className="principles-grid"><div className="principle"><span className="principle__number">A /</span><ShieldCheck size={20} /><h3>Trust the signal</h3><p>Clear states, clear ownership, clear next steps. No black boxes between the insight and the action.</p></div><div className="principle"><span className="principle__number">B /</span><RadioTower size={20} /><h3>Stay close to the field</h3><p>Tools shaped around real operators, real constraints, and the pace of a live network.</p></div><div className="principle"><span className="principle__number">C /</span><Sparkles size={20} /><h3>Make progress visible</h3><p>Measure movement in the system, not just activity in the software.</p></div></div></div></section>

        <section className="solar-section" aria-label="VoltGrid renewable energy field note"><div className="container solar-section__inner"><div className="solar-section__copy"><span className="section-index">03</span><p className="eyebrow"><span className="eyebrow-line" /> FIELD NOTE / 032</p><h2>More sources.<br />One <em>current.</em></h2><p>Solar, storage, flexible loads — the grid is becoming more distributed. VoltGrid helps every source behave like part of a system.</p><a className="arrow-link" href="#contact">Bring your source into view <ArrowRight size={18} /></a></div><div className="solar-section__image"><img src={assetUrl("voltgrid-solar-field.jpg")} alt="Solar panel field connected to a utility landscape" /><span className="image-caption image-caption--light">SOURCE MAP / 03</span></div></div></section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading"><div className="container contact-section__inner"><div className="contact-section__left"><p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> NEXT SIGNAL</p><h2 id="contact-heading">What could your<br /><em>grid say next?</em></h2></div><div className="contact-section__right"><p>Tell us where the signal gets lost today. We will bring a clearer view to the table.</p><a className="button button--lime" href="mailto:hello@voltgrid.energy">Start the conversation <ArrowUpRight size={16} /></a><span className="contact-section__small">No pitch deck required. Just the real operating question.</span></div></div></section>
      </main>

      <footer className="site-footer" id="github"><div className="container site-footer__top"><VoltLogo markClassName="site-footer__mark" /><div className="site-footer__note"><span>VOLTGRID ENERGY SYSTEMS</span><span>POWERING THE NEXT CLEAR DECISION</span></div><a className="github-link" href="https://github.com/MahmoudAlmodalal/ElectricalPower" target="_blank" rel="noreferrer"><Github size={17} /> View source on GitHub <ArrowUpRight size={15} /></a></div><div className="container site-footer__bottom"><span>© 2026 VoltGrid Energy</span><span>Built with React / Vite / GitHub Actions</span><span><Factory size={13} /> ELECTRIC POWER / EST. 2026</span></div></footer>
    </div>
  );
}
