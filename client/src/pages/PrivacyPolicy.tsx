const PrivacyPolicy = () => {
  return (
    <main className="legal-page">
      <nav className="legal-toc" aria-label="Privacy policy sections">
        <h2>On this page</h2>
        <a href="#information">Information we collect</a>
        <a href="#use">How we use your information</a>
        <a href="#storage">Data storage and security</a>
        <a href="#sharing">Data sharing</a>
        <a href="#rights">Your rights</a>
        <a href="#third-parties">Third-party services</a>
        <a href="#changes">Changes to this policy</a>
        <a href="#contact">Contact us</a>
      </nav>

      <article className="legal-content">
        <h1>Privacy policy</h1>
        <p className="legal-summary">
          Welcome to <strong>CashVolt</strong>. This policy explains how we
          collect, use, and protect your information when you use our budget
          tracking application.
        </p>

        <h2 id="information">1. Information we collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li>Account information (name, email address)</li>
          <li>Financial data you input (transactions, budgets, goals)</li>
          <li>Usage data (app interactions, device information)</li>
        </ul>

        <h2 id="use">2. How we use your information</h2>
        <ul>
          <li>To provide and maintain the app functionality</li>
          <li>To improve user experience and performance</li>
          <li>To store and organize your financial records</li>
          <li>To ensure account security</li>
        </ul>

        <h2 id="storage">3. Data storage and security</h2>
        <p>
          Your data is stored securely using industry-standard practices. We
          take reasonable measures to protect your information from
          unauthorized access, loss, or misuse.
        </p>

        <h2 id="sharing">4. Data sharing</h2>
        <p>
          We do not sell, trade, or rent your personal data. Your information
          is only used within the CashVolt system to provide core features.
        </p>

        <h2 id="rights">5. Your rights</h2>
        <ul>
          <li>Access your personal data</li>
          <li>Update or correct your information</li>
          <li>Request deletion of your account and data</li>
        </ul>

        <h2 id="third-parties">6. Third-party services</h2>
        <p>
          We may use third-party services (such as authentication or hosting
          providers). These services have their own privacy policies.
        </p>

        <h2 id="changes">7. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will
          be posted on this page with an updated revision date.
        </p>

        <h2 id="contact">8. Contact us</h2>
        <p>
          If you have any questions about this Privacy Policy, you can contact
          us at <span className="legal-contact">support@cashvolt.app</span>.
        </p>

        <p className="legal-updated">Last updated: April 2026</p>
      </article>
    </main>
  );
};

export default PrivacyPolicy;
