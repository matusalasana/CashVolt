import { Wallet, Zap, TrendingUp, ShieldCheck, Database } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="public-info-page">
      <header className="public-info-header">
        <h1>About CashVolt</h1>
        <p>
          CashVolt helps you understand your money through clear transactions,
          budgets, accounts and summaries.
        </p>
      </header>

      <section className="public-info-summary">
        <h2>How CashVolt works</h2>
        <p>
          <strong>Transactions are the source of truth.</strong> Budgets,
          analytics and balances are derived from the transactions you record.
        </p>
      </section>

      <section className="public-info-grid" aria-label="CashVolt features">
        <article className="public-info-card">
          <Zap aria-hidden="true" />
          <h2>Transaction tracking</h2>
          <p>Record income, expenses and savings activity in one place.</p>
        </article>
        <article className="public-info-card">
          <TrendingUp aria-hidden="true" />
          <h2>Clear summaries</h2>
          <p>Review charts and summaries calculated from your transaction data.</p>
        </article>
        <article className="public-info-card">
          <Wallet aria-hidden="true" />
          <h2>Separate accounts</h2>
          <p>Keep cash and bank balances organized in separate accounts.</p>
        </article>
        <article className="public-info-card">
          <Database aria-hidden="true" />
          <h2>Connected records</h2>
          <p>Accounts, categories, transactions and budgets work together.</p>
        </article>
        <article className="public-info-card">
          <ShieldCheck aria-hidden="true" />
          <h2>Data integrity</h2>
          <p>Financial values are stored once or calculated from your records.</p>
        </article>
      </section>

      <section className="public-info-section">
        <h2>From transaction to summary</h2>
        <ul>
          <li>Record money in an account.</li>
          <li>Assign a category to each transaction.</li>
          <li>Set monthly limits for spending categories.</li>
          <li>Review summaries calculated from transaction data.</li>
        </ul>
      </section>

      <section className="public-info-section">
        <h2>Designed for everyday money</h2>
        <p>
          Keep cash, bank, and wallet accounts separate, record activity in
          Ethiopian birr, and choose categories that make sense for your life.
          The dashboard and budget views use those records to show what changed
          and what remains.
        </p>
      </section>

      <section className="public-info-section">
        <h2>A clear place to start</h2>
        <ol>
          <li>Create your account and add the accounts you use.</li>
          <li>Record income and expenses as they happen.</li>
          <li>Review your categories, budgets, and monthly summaries.</li>
        </ol>
      </section>

      <section className="public-info-closing">
        <h2>Clarity in every transaction</h2>
        <p>CashVolt turns financial records into a clearer view of your money.</p>
        <div className="public-info-actions">
          <Link className="cv-button cv-button--primary cv-focus-ring" to="/signup">
            Create free account
          </Link>
          <Link className="public-info-link cv-focus-ring" to="/contact">
            Contact CashVolt
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
