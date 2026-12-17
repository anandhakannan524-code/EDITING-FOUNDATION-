import { useState } from "react";
import {
  Crown, Menu, X, ArrowUpRight, ShoppingBag,
  Smartphone, Monitor, BrainCircuit, GraduationCap,
  Gavel, Headset, Sparkles, ShieldCheck, ChevronRight
} from "lucide-react";
import "./App.css";
import Auth from "./pages/Auth.jsx";

const departments = [
  { icon: ShoppingBag, name: "PRO SELLER", desc: "Explore products, orders and premium editing resources.", tag: "MARKETPLACE" },
  { icon: Gavel, name: "AI JUDGE", desc: "Advanced editing analysis and competition evaluation.", tag: "AI EVALUATION" },
  { icon: BrainCircuit, name: "ASSISTANT", desc: "Your intelligent companion for registrations and events.", tag: "AI ASSISTANT" },
  { icon: GraduationCap, name: "COACH", desc: "Learn editing techniques and master your creativity.", tag: "EDITING ACADEMY" },
  { icon: Headset, name: "SUPPORT TEAM", desc: "Get help with products, orders and technical issues.", tag: "24/7 SUPPORT" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(true);
  const [category, setCategory] = useState("all");

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  if (authOpen) return <Auth onClose={() => setAuthOpen(false)} />;

  return (
    <main>
      <div className="announcement">
        <Sparkles size={13} />
        <span>WELCOME TO THE NEXT LEVEL OF EDITING</span>
        <Sparkles size={13} />
      </div>

      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Crown size={24}/></span>
          <span>EDITING <b>FOUNDATION</b><small>THE CREATOR ECOSYSTEM</small></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#marketplace" onClick={() => setMenuOpen(false)}>Marketplace</a>
          <a href="#departments" onClick={() => setMenuOpen(false)}>AI Hub</a>
          <a href="#academy" onClick={() => setMenuOpen(false)}>Academy</a>
          <a className="discord-nav-button"
             href="https://discord.gg/YEjh7v6mkt"
             target="_blank" rel="noopener noreferrer">
            <span>JOIN OUR DISCORD</span>
            <ArrowUpRight size={16}/>
          </a>
          <button className="nav-button" onClick={() => setAuthOpen(true)}>Login / Sign Up</button>
          <button className="nav-button" onClick={() => scrollTo("departments")}>
            Explore platform <ArrowUpRight size={16}/>
          </button>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow"/>
        <div className="hero-content">
          <div className="eyebrow"><span/> BUILT FOR THE CREATIVE GENERATION</div>
          <h1>CREATE BEYOND<br/>THE <span>ORDINARY.</span></h1>
          <p className="hero-description">
            One destination for premium editing resources, intelligent AI
            tools and the creators who refuse to settle for ordinary.
          </p>
          <div className="hero-actions">
            <a className="discord-nav-button hero-discord"
               href="https://discord.gg/YEjh7v6mkt"
               target="_blank" rel="noopener noreferrer">
              JOIN OUR DISCORD <ArrowUpRight size={18}/>
            </a>
            <button className="gold-button" onClick={() => scrollTo("marketplace")}>
              Explore marketplace <ArrowUpRight size={18}/>
            </button>
            <button className="outline-button" onClick={() => scrollTo("departments")}>
              Discover AI hub <ChevronRight size={17}/>
            </button>
          </div>
          <div className="hero-note">
            <ShieldCheck size={16}/> MOBILE + PC EDITING ECOSYSTEM
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"/>
          <div className="visual-orbit orbit-two"/>
          <div className="visual-card">
            <div className="visual-top"><Crown size={19}/><span>EDITING FOUNDATION EXCLUSIVE</span></div>
            <div className="visual-emblem">PS</div>
            <div className="visual-title">THE ART OF<br/><span>CREATION.</span></div>
            <div className="visual-bottom"><span>EST. FOR CREATORS</span><Sparkles size={19}/></div>
          </div>
          <div className="floating-label label-top">✦ PREMIUM RESOURCES</div>
          <div className="floating-label label-bottom">✦ INTELLIGENCE MEETS CREATIVITY</div>
        </div>
        <div className="hero-index">01 / THE CREATOR ECOSYSTEM</div>
      </section>

      <section className="trust-strip">
        <span>DESIGNED FOR CREATORS</span><i/>
        <span>MOBILE EDITING</span><i/>
        <span>PC EDITING</span><i/>
        <span>AI-POWERED TOOLS</span>
      </section>

      <section className="section marketplace" id="marketplace">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE MARKETPLACE</div>
            <h2>TOOLS FOR YOUR <span>VISION.</span></h2>
            <p>Everything you need to bring your creative ideas to life.</p>
          </div>
          <span className="section-number">01 — 02</span>
        </div>

        <div className="category-tabs">
          {["all", "mobile", "pc"].map(item => (
            <button key={item} className={category === item ? "tab active" : "tab"} onClick={() => setCategory(item)}>
              {item === "all" ? "All platforms" : item === "mobile" ? "Mobile editing" : "PC editing"}
            </button>
          ))}
        </div>

        <div className="platform-grid">
          {(category === "all" || category === "mobile") && (
            <article className="platform-card mobile-card">
              <div className="platform-icon"><Smartphone size={27}/></div>
              <span className="card-kicker">01 / MOBILE CREATION</span>
              <h3>EDIT ON<br/>THE <span>GO.</span></h3>
              <p>Discover presets, XML files, effects and creative resources for mobile editors.</p>
              <div className="platform-tags"><span>ALIGHT MOTION</span><span>CAPCUT</span><span>VN</span></div>
              <button onClick={() => scrollTo("coming-soon")}>Explore mobile <ArrowUpRight size={17}/></button>
            </article>
          )}

          {(category === "all" || category === "pc") && (
            <article className="platform-card pc-card">
              <div className="platform-icon"><Monitor size={27}/></div>
              <span className="card-kicker">02 / PROFESSIONAL CREATION</span>
              <h3>CREATE<br/>WITHOUT <span>LIMITS.</span></h3>
              <p>Explore professional presets, plugins, transitions and production tools.</p>
              <div className="platform-tags"><span>AFTER EFFECTS</span><span>PREMIERE PRO</span></div>
              <button onClick={() => scrollTo("coming-soon")}>Explore PC tools <ArrowUpRight size={17}/></button>
            </article>
          )}
        </div>
      </section>

      <section className="section departments" id="departments">
        <div className="section-heading">
          <div>
            <div className="eyebrow">INTELLIGENCE REIMAGINED</div>
            <h2>ONE CORE. <span>FIVE MINDS.</span></h2>
            <p>Meet the intelligent departments powering our ecosystem.</p>
          </div>
          <span className="section-number">02 — 02</span>
        </div>

        <div className="department-grid">
          {departments.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="department-card" key={item.name}>
                <div className="department-top">
                  <span>0{index + 1}</span><Icon size={23}/>
                </div>
                <span className="department-tag">{item.tag}</span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <button onClick={() => scrollTo("coming-soon")}>
                  Discover department <ArrowUpRight size={16}/>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="academy-banner" id="academy">
        <div className="academy-content">
          <div className="eyebrow">THE CREATOR ACADEMY</div>
          <h2>MASTER YOUR<br/><span>CREATIVE EDGE.</span></h2>
          <p>Learn techniques, explore workflows and take your editing skills further.</p>
          <button className="gold-button" onClick={() => scrollTo("coming-soon")}>Explore academy <ArrowUpRight size={17}/></button>
        </div>
        <div className="academy-symbol"><GraduationCap size={105}/></div>
      </section>

      <section className="coming-section" id="coming-soon">
        <div className="eyebrow">THE NEXT CHAPTER</div>
        <h2>YOUR CREATIVE WORLD.<br/><span>ONE DESTINATION.</span></h2>
        <p>We're building the complete EDITING FOUNDATION experience.</p>
      </section>

      <section className="discord-hub" id="discord">
        <div className="discord-content">
          <div className="eyebrow">OUR OFFICIAL COMMUNITY</div>
          <h2>YOUR PEOPLE.<br/><span>YOUR FOUNDATION.</span></h2>
          <p>
            Join EDITING FOUNDATION on Discord. Connect with creators,
            explore editing resources, participate in competitions and
            experience our five AI departments.
          </p>
          <div className="discord-features">
            <span>✦ CREATOR COMMUNITY</span>
            <span>✦ EDITING COMPETITIONS</span>
            <span>✦ AI DEPARTMENTS</span>
            <span>✦ COMMUNITY SUPPORT</span>
          </div>
          <a className="discord-button"
             href="https://discord.gg/YEjh7v6mkt"
             target="_blank" rel="noopener noreferrer">
            JOIN OUR DISCORD <span>↗</span>
          </a>
        </div>
        <div className="discord-emblem">EF</div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-icon"><Crown size={22}/></span>
          <span>EDITING <b>FOUNDATION</b><small>THE CREATOR ECOSYSTEM</small></span>
        </a>
        <span>CRAFTED FOR CREATORS.</span>
        <span>© 2026 EDITING FOUNDATION</span>
      </footer>
    </main>
  );
}

export default App;
