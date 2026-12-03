import { useState } from "react";
import { Bell, Mail } from "lucide-react";

const NotificationSection = () => {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [newsletterEnabled, setNewsletterEnabled] = useState(false);
  const rows = [
    {
      label: "Push notifications",
      description: "Alerts about account activity",
      enabled: pushEnabled,
      setEnabled: setPushEnabled,
      icon: Bell,
    },
    {
      label: "Email updates",
      description: "Product news and practical tips",
      enabled: newsletterEnabled,
      setEnabled: setNewsletterEnabled,
      icon: Mail,
    },
  ];

  return (
    <section className="settings-section">
      <div className="settings-section-heading">
        <h2>Notifications</h2>
        <p>Choose which updates you want to receive.</p>
      </div>
      <div className="settings-preference-list">
        {rows.map(({ label, description, enabled, setEnabled, icon: Icon }) => (
          <div className="settings-preference" key={label}>
            <span className="settings-preference-icon" aria-hidden="true">
              <Icon size={19} />
            </span>
            <div>
              <h3>{label}</h3>
              <p>{description}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label={label}
              className={`settings-switch cv-focus-ring${enabled ? " is-on" : ""}`}
              onClick={() => setEnabled(!enabled)}
            >
              <span />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NotificationSection;