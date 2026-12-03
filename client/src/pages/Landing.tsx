import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleHelp,
  FileSpreadsheet,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Upload,
  Wallet,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/theme";

type LandingThemeToggleProps = {
  isDark: boolean;
  onToggle: () => void;
};

const LandingThemeToggle = ({ isDark, onToggle }: LandingThemeToggleProps) => (
  <button
    aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    className="landing-theme-toggle cv-focus-ring"
    onClick={onToggle}
    title={`Switch to ${isDark ? "light" : "dark"} theme`}
    type="button"
  >
    {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    <span className="landing-theme-toggle-label">
      {isDark ? "Light theme" : "Dark theme"}
    </span>
  </button>
);

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <main className="landing-page">
      <header className="landing-header">
        <Link className="landing-brand" to="/" aria-label="CashVolt home">
          <span className="landing-brand-mark"><Wallet size={19} strokeWidth={2.2} /></span>
          <span>CashVolt</span>
        </Link>

        <nav className="landing-desktop-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <LandingThemeToggle isDark={isDark} onToggle={toggleTheme} />
          <Link className="landing-login-link" to="/login">Log in</Link>
          <Link className="landing-button landing-button-nav" to="/signup">Create free account</Link>
        </nav>

        <div className="landing-mobile-actions">
          <LandingThemeToggle isDark={isDark} onToggle={toggleTheme} />
          <Link className="landing-button landing-button-mobile" to="/signup">Create free account</Link>
          <button
            aria-controls="landing-mobile-nav"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="landing-menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className={`landing-mobile-nav${isMenuOpen ? " is-open" : ""}`}
          id="landing-mobile-nav"
        >
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
          <Link to="/login" onClick={closeMenu}>Log in</Link>
        </nav>
      </header>

      <section aria-labelledby="landing-title" className="landing-hero">
        <div className="landing-hero-copy">
          <h1 id="landing-title">Tell CashVolt what you spent. It does the rest.</h1>
          <p>
            Track everyday spending in plain language, then see where your money
            is going in ETB.
          </p>
          <div className="landing-hero-actions">
            <Link className="landing-button" to="/signup">Create free account <ArrowRight size={17} /></Link>
            <a className="landing-text-link" href="#how-it-works">See how it works <ArrowDown size={16} /></a>
          </div>
        </div>

        <div aria-label="Example of entering a lunch expense" className="landing-entry-demo" role="group">
          <div className="landing-say-bar" role="img" aria-label="spent 200 birr on lunch">
            <Sparkles aria-hidden="true" className="landing-say-sparkle" size={18} />
            <span aria-hidden="true" className="landing-demo-typed">spent 200 birr on lunch</span>
            <span aria-hidden="true" className="landing-demo-caret" />
          </div>
          <article className="landing-transaction-preview">
            <div className="landing-transaction-heading">
              <div>
                <span className="landing-preview-label">New transaction</span>
                <h2>Review the details</h2>
              </div>
              <span className="landing-ai-tag"><Sparkles size={13} /> AI suggested</span>
            </div>
            <div className="landing-transaction-amount">
              <span>Amount</span>
              <strong className="landing-money">ETB 200.00</strong>
            </div>
            <dl className="landing-transaction-details">
              <div><dt>Category</dt><dd>Eating out</dd></div>
              <div><dt>Account</dt><dd>Cash on hand</dd></div>
              <div><dt>Date</dt><dd>Today</dd></div>
              <div><dt>Type</dt><dd><span className="landing-expense-dot" /> Expense</dd></div>
            </dl>
            <Link className="landing-save-button" to="/signup">Save transaction <Check size={16} /></Link>
          </article>
        </div>
      </section>

      <section aria-labelledby="how-title" className="landing-section landing-how" id="how-it-works">
        <div className="landing-section-heading">
          <h2 id="how-title">How it works</h2>
          <p>From a quick note to a clearer picture of your money.</p>
        </div>
        <div className="landing-step-grid">
          <article className="landing-step-card">
            <div className="landing-step-title"><span>1</span><h3>Type or import</h3></div>
            <p>Say it in plain words or upload a CSV.</p>
            <div className="landing-step-ui landing-step-entry">
              <Sparkles size={15} /><span>coffee with Hana, 85 birr</span>
              <Upload aria-hidden="true" size={15} />
            </div>
          </article>
          <article className="landing-step-card">
            <div className="landing-step-title"><span>2</span><h3>Confirm</h3></div>
            <p>Check the details CashVolt filled in and save.</p>
            <div className="landing-step-ui landing-step-confirm">
              <span><Check size={14} /> Eating out</span><strong className="landing-money">ETB 85.00</strong>
            </div>
          </article>
          <article className="landing-step-card">
            <div className="landing-step-title"><span>3</span><h3>Understand</h3></div>
            <p>See summaries, budgets, and alerts.</p>
            <div className="landing-step-ui landing-step-bars" aria-label="Example spending summary" role="img">
              <span><i /><i /><i /><i /><i /><i /></span>
              <strong>Monthly summary</strong>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="dashboard-title" className="landing-section landing-dashboard-section">
        <div className="landing-dashboard-preview">
          <div className="landing-preview-top">
            <div><span className="landing-preview-label">Your overview</span><h3>This month</h3></div>
            <span className="landing-month-pill">November <ChevronRight size={14} /></span>
          </div>
          <div className="landing-preview-balance">
            <span>Total balance</span>
            <strong className="landing-money">ETB 24,380.00</strong>
          </div>
          <div className="landing-spend-left">
            <span className="landing-spend-icon"><Wallet size={17} /></span>
            <p><strong className="landing-money">ETB 5,570.00</strong> left to spend this month</p>
          </div>
          <div className="landing-category-chart">
            <h4>Spending by category</h4>
            <div className="landing-category-row"><span><i className="landing-category-dot category-food" /> Food</span><b className="landing-money">ETB 2,100.00</b></div>
            <div className="landing-category-bar"><i className="category-food" /></div>
            <div className="landing-category-row"><span><i className="landing-category-dot category-home" /> Home</span><b className="landing-money">ETB 1,650.00</b></div>
            <div className="landing-category-bar"><i className="category-home" /></div>
            <div className="landing-category-row"><span><i className="landing-category-dot category-transport" /> Transport</span><b className="landing-money">ETB 980.00</b></div>
            <div className="landing-category-bar"><i className="category-transport" /></div>
          </div>
          <div className="landing-budget-progress">
            <div><span>Monthly budget</span><strong className="landing-money">ETB 8,430.00 <small>of ETB 12,000.00</small></strong></div>
            <div className="landing-progress-track"><i /></div>
          </div>
        </div>
        <div className="landing-dashboard-copy">
          <h2 id="dashboard-title">Know where your money goes</h2>
          <p>
            Budgets and monthly summaries turn a list of expenses into a plan
            you can actually use. See what is left, what has changed, and what
            may need your attention.
          </p>
          <Link className="landing-inline-link" to="/signup">Get a clearer view <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section aria-labelledby="ai-title" className="landing-section landing-ai-section">
        <div className="landing-section-heading">
          <h2 id="ai-title">AI that helps, never decides for you</h2>
          <p>Helpful suggestions stay suggestions. You stay in control.</p>
        </div>
        <div className="landing-ai-grid">
          <article className="landing-ai-example">
            <span className="landing-ai-icon"><Sparkles size={16} /> Spending summary</span>
            <p>You spent <strong className="landing-money">ETB 12,430.00</strong> this month and earned <strong className="landing-money">ETB 18,000.00</strong>.</p>
          </article>
          <article className="landing-ai-example">
            <span className="landing-ai-icon"><Sparkles size={16} /> Budget idea</span>
            <p>You could set your food budget to <strong className="landing-money">ETB 3,500.00</strong> based on recent spending.</p>
            <div aria-hidden="true" className="landing-ai-actions">
              <button disabled type="button">Accept</button>
              <button disabled type="button">Adjust</button>
              <button disabled type="button">Dismiss</button>
            </div>
          </article>
          <article className="landing-ai-example">
            <span className="landing-ai-icon"><Sparkles size={16} /> Spending alert</span>
            <p>Transport spending this week is <strong>2.3×</strong> your usual.</p>
          </article>
        </div>
        <p className="landing-ai-promise">Nothing is saved or changed without your confirmation.</p>
      </section>

      <section aria-labelledby="import-title" className="landing-section landing-import-section">
        <div className="landing-import-copy">
          <h2 id="import-title">Bring your history with you</h2>
          <p>Already have a transaction file? Import a CSV and check the column matches before anything is added.</p>
        </div>
        <div className="landing-import-preview">
          <div className="landing-file-row">
            <span className="landing-file-icon"><FileSpreadsheet size={19} /></span>
            <div><strong>bank-statement.csv</strong><small>CSV file · 145 rows</small></div>
            <Check aria-label="File ready" className="landing-file-check" size={18} />
          </div>
          <div className="landing-mapping-table">
            <div className="landing-mapping-head"><span>File column</span><span>CashVolt field</span></div>
            <div><span>Date</span><span>Date <Check size={13} /></span></div>
            <div><span>Amount</span><span>Amount <Check size={13} /></span></div>
            <div><span>Description</span><span>Description <Check size={13} /></span></div>
          </div>
          <div className="landing-import-status"><span><i />142 ready, 3 need attention</span><ArrowRight size={15} /></div>
        </div>
      </section>

      <section aria-labelledby="ask-title" className="landing-section landing-ask-section">
        <div className="landing-ask-copy">
          <h2 id="ask-title">Ask in plain language</h2>
          <p>Ask a money question the way you would ask a person. See the answer and the information behind it.</p>
        </div>
        <div className="landing-chat-preview">
          <div className="landing-chat-question"><CircleHelp size={17} /><span>Can I afford ETB 3,000 this week?</span></div>
          <div className="landing-chat-answer">
            <span className="landing-ai-icon"><Sparkles size={15} /> CashVolt</span>
            <p>Your monthly budget has <strong className="landing-money">ETB 5,570.00</strong> left. Based on your recent weekly spending, this purchase would put you above your usual pace.</p>
            <div className="landing-answer-sources"><span>Based on</span><span>November budget</span><span>Recent transactions</span></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="privacy-title" className="landing-section landing-privacy">
        <div className="landing-privacy-icon"><ShieldCheck size={21} /></div>
        <div className="landing-privacy-copy">
          <h2 id="privacy-title">Your data stays yours</h2>
          <p>Export your data anytime. Delete your account anytime. AI never changes your records without confirmation.</p>
        </div>
        <Link className="landing-inline-link" to="/privacy">Read our privacy policy <ArrowUpRight size={15} /></Link>
      </section>

      <section className="landing-final-cta">
        <div>
          <h2>Start tracking in under a minute</h2>
          <p>Build a clearer picture, one transaction at a time.</p>
        </div>
        <div className="landing-final-actions">
          <Link className="landing-button landing-button-light" to="/signup">Create free account <ArrowRight size={16} /></Link>
          <Link className="landing-final-login" to="/login">Log in</Link>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <Link className="landing-brand" to="/" aria-label="CashVolt home">
            <span className="landing-brand-mark"><Wallet size={18} strokeWidth={2.2} /></span>
            <span>CashVolt</span>
          </Link>
          <p>A clearer view of your money.</p>
        </div>
        <nav aria-label="Footer navigation" className="landing-footer-links">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/login">Log in</Link>
        </nav>
      </footer>
    </main>
  );
};

export default Landing;
