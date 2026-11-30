import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Check,
  CreditCard,
  Menu,
  PieChart,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "All your accounts, together",
    description:
      "See the full picture across your accounts, without jumping between screens.",
  },
  {
    icon: CreditCard,
    title: "Know where it goes",
    description:
      "Keep income and spending organized with transactions and categories.",
  },
  {
    icon: PieChart,
    title: "Make a plan that feels doable",
    description:
      "Set category budgets and savings goals that work with real life.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Turn numbers into insight",
    description:
      "Explore clear summaries of your income, expenses, and habits over time.",
  },
];

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="landing-page">
      <header className="landing-header">
        <Link className="landing-brand" to="/" aria-label="CashVolt home">
          <span className="landing-brand-mark"><Zap size={19} fill="currentColor" /></span>
          <span>cashvolt</span>
        </Link>

        <button
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          className="landing-menu-toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`landing-nav${isMenuOpen ? " is-open" : ""}`}>
          <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it works</a>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
          <div className="landing-nav-actions">
            <Link className="landing-login-link" to="/login" onClick={() => setIsMenuOpen(false)}>
              Log in
            </Link>
            <Link className="landing-button landing-button-small" to="/signup" onClick={() => setIsMenuOpen(false)}>
              Get started <ArrowRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-copy">
          <div className="landing-eyebrow"><Sparkles size={14} /> A clearer way to manage money</div>
          <h1>Your money,<br /><span>in a better</span> place.</h1>
          <p className="landing-hero-description">
            Less guesswork, more confidence. Bring your accounts, spending,
            budgets, and goals together in one refreshingly clear view.
          </p>
          <div className="landing-hero-actions">
            <Link className="landing-button" to="/signup">
              Start your money reset <ArrowRight size={17} />
            </Link>
            <a className="landing-text-link" href="#features">
              See what you can do <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="landing-reassurance">
            <span className="landing-check"><Check size={13} /></span>
            Built for everyday clarity, not financial jargon
          </div>
        </div>

        <div className="landing-visual" aria-label="CashVolt dashboard preview">
          <div className="landing-orbit landing-orbit-one" />
          <div className="landing-orbit landing-orbit-two" />
          <div className="landing-dashboard-card">
            <div className="landing-dashboard-top">
              <div>
                <span className="landing-card-overline">YOUR OVERVIEW</span>
                <h2>Good morning<span className="landing-wave">✳</span></h2>
              </div>
              <div className="landing-avatar">S</div>
            </div>
            <div className="landing-balance-label">Total balance</div>
            <div className="landing-balance">$12,840<span>.50</span></div>
            <div className="landing-change"><ArrowUpRight size={14} /> 8.2% <span>this month</span></div>
            <div className="landing-chart">
              <div className="landing-chart-grid">
                <span>$15k</span><span>$10k</span><span>$5k</span>
              </div>
              <svg viewBox="0 0 440 124" role="img" aria-label="A rising balance trend">
                <defs>
                  <linearGradient id="landingChartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#b6f278" stopOpacity=".24" />
                    <stop offset="100%" stopColor="#b6f278" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 94 C26 86 31 69 60 79 S97 91 124 64 S163 68 190 58 S226 74 253 49 S295 55 317 35 S352 50 374 23 S411 33 440 8 V124 H0 Z" fill="url(#landingChartFill)" />
                <path d="M0 94 C26 86 31 69 60 79 S97 91 124 64 S163 68 190 58 S226 74 253 49 S295 55 317 35 S352 50 374 23 S411 33 440 8" fill="none" stroke="#b6f278" strokeWidth="3" strokeLinecap="round" />
                <circle cx="374" cy="23" r="5" fill="#b6f278" stroke="#17281d" strokeWidth="3" />
              </svg>
              <div className="landing-chart-months"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span></div>
            </div>
            <div className="landing-dashboard-bottom">
              <span><i className="landing-dot landing-dot-income" /> Income <b>$4,250</b></span>
              <span><i className="landing-dot landing-dot-spending" /> Spending <b>$2,180</b></span>
            </div>
          </div>
          <div className="landing-float-card landing-budget-card">
            <span className="landing-float-icon"><PieChart size={17} /></span>
            <div><small>Monthly budget</small><strong>On track <Check size={13} /></strong></div>
            <div className="landing-budget-bar"><i /></div>
          </div>
          <div className="landing-float-card landing-goal-card">
            <span className="landing-goal-icon"><Zap size={16} fill="currentColor" /></span>
            <div><small>Weekend getaway</small><strong>$780 <span>of $1,000</span></strong></div>
            <div className="landing-goal-progress"><i /></div>
          </div>
        </div>
      </section>

      <section className="landing-proof" aria-label="CashVolt benefits">
        <p>Everything you need to feel good about your money</p>
        <div className="landing-proof-items">
          <span><Wallet size={17} /> Accounts in one view</span>
          <span><CreditCard size={17} /> Spending with context</span>
          <span><ShieldCheck size={17} /> Your finances, your pace</span>
        </div>
      </section>

      <section className="landing-features" id="features">
        <div className="landing-section-heading">
          <span className="landing-section-kicker">A little more in control</span>
          <h2>Good money habits<br />start with a clear view.</h2>
          <p>CashVolt brings the everyday pieces of your finances into one calm, useful workspace.</p>
        </div>
        <div className="landing-feature-grid">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article className="landing-feature-card" key={title}>
              <span className={`landing-feature-icon landing-feature-icon-${index + 1}`}><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowRight className="landing-feature-arrow" size={17} />
            </article>
          ))}
        </div>
      </section>

      <section className="landing-how" id="how-it-works">
        <div className="landing-how-copy">
          <span className="landing-section-kicker">Simple by design</span>
          <h2>From money moments<br />to a bigger picture.</h2>
          <p>Start with what you know. CashVolt helps connect the dots as you go, so you can make your next decision with more confidence.</p>
          <Link className="landing-light-link" to="/signup">Make a fresh start <ArrowRight size={16} /></Link>
        </div>
        <div className="landing-steps">
          <div className="landing-step"><span>01</span><div><h3>Add your accounts</h3><p>Bring your financial accounts into one organized view.</p></div></div>
          <div className="landing-step"><span>02</span><div><h3>Track what matters</h3><p>Record transactions, set budgets, and define savings goals.</p></div></div>
          <div className="landing-step"><span>03</span><div><h3>See your progress</h3><p>Use clear summaries to understand where you are and what’s next.</p></div></div>
        </div>
      </section>

      <section className="landing-cta">
        <div className="landing-cta-sparkle"><Sparkles size={22} /></div>
        <span className="landing-section-kicker">A calmer money routine starts here</span>
        <h2>Make room for what<br />you want your money to do.</h2>
        <p>Get a clearer view of your finances, one small step at a time.</p>
        <Link className="landing-button" to="/signup">Get started with CashVolt <ArrowRight size={17} /></Link>
      </section>

      <footer className="landing-footer">
        <Link className="landing-brand" to="/" aria-label="CashVolt home">
          <span className="landing-brand-mark"><Zap size={17} fill="currentColor" /></span>
          <span>cashvolt</span>
        </Link>
        <p>Clarity for your everyday finances.</p>
        <nav aria-label="Footer navigation">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/login">Log in</Link>
        </nav>
        <span className="landing-copyright">© {new Date().getFullYear()} CashVolt</span>
      </footer>
    </main>
  );
};

export default Landing;
