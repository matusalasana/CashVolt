import { Banknote, Globe } from "lucide-react";

const GeneralSettings = () => {
  return (
    <section className="settings-section">
      <div className="settings-section-heading">
        <h2>General</h2>
        <p>Your account uses Ethiopian birr and English.</p>
      </div>
      <div className="settings-preference-list">
        <div className="settings-preference">
          <span className="settings-preference-icon" aria-hidden="true">
            <Banknote size={19} />
          </span>
          <div>
            <h3>Currency</h3>
            <p>ETB · Ethiopian birr</p>
          </div>
          <span className="settings-preference-value">ETB</span>
        </div>
        <div className="settings-preference">
          <span className="settings-preference-icon" aria-hidden="true">
            <Globe size={19} />
          </span>
          <div>
            <h3>Language</h3>
            <p>App language</p>
          </div>
          <span className="settings-preference-value">English</span>
        </div>
      </div>
    </section>
  );
};

export default GeneralSettings;