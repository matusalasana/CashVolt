import type { FormEvent } from "react";
import { Mail, Phone, Send, MessageSquare, Bug, Lightbulb } from "lucide-react";

const SUPPORT_EMAIL = "matusalasana@gmail.com";

const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const subject = String(formData.get("subject") ?? "").trim();
  const message = [
    `Request type: ${formData.get("request-type") ?? "help"}`,
    `Name: ${formData.get("name") ?? ""}`,
    `Email: ${formData.get("email") ?? ""}`,
    "",
    String(formData.get("message") ?? ""),
  ].join("\n");
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`[CashVolt] ${subject}`)}&body=${encodeURIComponent(message)}`;
  window.location.href = mailto;
};

const Contact = () => {
  return (
    <main className="public-info-page contact-page">
      <header className="public-info-header">
        <h1>Contact CashVolt</h1>
        <p>
          Reach out about an account, transaction, or problem using the details
          below.
        </p>
      </header>

      <section className="contact-options" aria-label="Contact details">
        <article className="contact-option">
          <Mail aria-hidden="true" />
          <h2>Email support</h2>
          <p><a className="contact-direct-link cv-focus-ring" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
        </article>
        <article className="contact-option">
          <Phone aria-hidden="true" />
          <h2>Phone support</h2>
          <p><a className="contact-direct-link cv-focus-ring" href="tel:+251945807386">+251-945807386</a></p>
        </article>
        <article className="contact-option">
          <MessageSquare aria-hidden="true" />
          <h2>Response time</h2>
          <p>Usually within 24 hours</p>
        </article>
      </section>

      <section className="public-info-section">
        <h2>What helps us respond</h2>
        <p>
          Include the page you were using, what you expected to happen, and
          roughly when the issue occurred. For a transaction question, describe
          the record without sharing private account details.
        </p>
        <ul>
          <li>Tell us whether you need help, want to report a problem, or have feedback.</li>
          <li>Include steps to reproduce a technical issue when possible.</li>
          <li>Never send your password, PIN, or full payment-card details.</li>
        </ul>
      </section>

      <section className="contact-form-panel">
        <h2>Send a request</h2>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <fieldset>
            <legend>What do you need help with?</legend>
            <div className="contact-request-types">
              <label>
                <input type="radio" name="request-type" value="bug" required />
                <Bug size={17} aria-hidden="true" />
                <span>Report a problem</span>
              </label>
              <label>
                <input type="radio" name="request-type" value="feature" />
                <Lightbulb size={17} aria-hidden="true" />
                <span>Share feedback</span>
              </label>
              <label>
                <input type="radio" name="request-type" value="help" />
                <MessageSquare size={17} aria-hidden="true" />
                <span>General help</span>
              </label>
            </div>
          </fieldset>

          <div className="contact-form-grid">
            <div>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div>
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div>
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" type="text" placeholder="Subject" required />
          </div>
          <div>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Describe what you need help with"
              rows={5}
              required
            />
          </div>
          <button type="submit" className="cv-button cv-button--primary cv-focus-ring">
            <Send size={17} aria-hidden="true" />
            Open email draft
          </button>
        </form>
        <p className="contact-form-note">
          Your email app will open with the details filled in. Review the
          message and send it from your own account.
        </p>
      </section>

      <p className="contact-page-note">
        We usually respond within 24 hours. If the email draft does not open,
        contact us directly at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </main>
  );
};

export default Contact;
