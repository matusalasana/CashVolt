const TermsOfService = () => {
  return (
    <main className="legal-page">
      <nav className="legal-toc" aria-label="Terms of service sections">
        <h2>On this page</h2>
        <a href="#service">Use of the service</a>
        <a href="#accounts">User accounts</a>
        <a href="#accuracy">Data accuracy</a>
        <a href="#prohibited">Prohibited use</a>
        <a href="#liability">Limitation of liability</a>
        <a href="#changes">Changes to terms</a>
        <a href="#contact">Contact</a>
      </nav>

      <article className="legal-content">
        <h1>Terms of service</h1>
        <p className="legal-summary">
          Welcome to <strong>CashVolt</strong>. By using this application, you
          agree to the following terms and conditions. Please read them
          carefully.
        </p>

        <h2 id="service">1. Use of the service</h2>
        <p>
          CashVolt provides personal finance tracking tools including budgets,
          transactions, accounts, and analytics. You agree to use the app only
          for lawful and personal financial management purposes.
        </p>

        <h2 id="accounts">2. User accounts</h2>
        <p>
          You are responsible for maintaining the security of your account
          credentials. Any activity under your account is your responsibility.
        </p>

        <h2 id="accuracy">3. Data accuracy</h2>
        <p>
          You are responsible for the accuracy of the financial data you input.
          CashVolt does not guarantee financial outcomes based on your entries.
        </p>

        <h2 id="prohibited">4. Prohibited use</h2>
        <ul>
          <li>Using the app for illegal activities</li>
          <li>Attempting to hack, reverse engineer, or disrupt the system</li>
          <li>Sharing false or misleading financial data intentionally</li>
        </ul>

        <h2 id="liability">5. Limitation of liability</h2>
        <p>
          CashVolt is provided "as is" without warranties of any kind. We are
          not responsible for financial losses or decisions made using the app.
        </p>

        <h2 id="changes">6. Changes to terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of the app
          means you accept the updated Terms.
        </p>

        <h2 id="contact">7. Contact</h2>
        <p>
          If you have questions about these Terms, contact us at{" "}
          <span className="legal-contact">support@cashvolt.app</span>.
        </p>

        <p className="legal-updated">Last updated: April 2026</p>
      </article>
    </main>
  );
};

export default TermsOfService;
