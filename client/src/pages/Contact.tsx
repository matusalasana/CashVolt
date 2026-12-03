import { Mail, Phone, Send, MessageSquare, Bug, Lightbulb } from "lucide-react";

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
          <p>matusalasana@gmail.com</p>
        </article>
        <article className="contact-option">
          <Phone aria-hidden="true" />
          <h2>Phone support</h2>
          <p>+251-945807386</p>
        </article>
        <article className="contact-option">
          <MessageSquare aria-hidden="true" />
          <h2>Response time</h2>
          <p>Usually within 24 hours</p>
        </article>
      </section>

      <section className="contact-form-panel">
        <h2>Send a request</h2>
        <form className="contact-form">
          <fieldset>
            <legend>What do you need help with?</legend>
            <div className="contact-request-types">
              <label>
                <input type="radio" name="request-type" value="bug" />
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
              <input id="contact-name" type="text" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" type="email" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" type="text" placeholder="Subject" />
          </div>
          <div>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              placeholder="Describe what you need help with"
              rows={5}
            />
          </div>
          <button type="submit" className="cv-button cv-button--primary cv-focus-ring">
            <Send size={17} aria-hidden="true" />
            Send message
          </button>
        </form>
      </section>

      <p className="contact-page-note">CashVolt support</p>
    </main>
  );
};

export default Contact;
