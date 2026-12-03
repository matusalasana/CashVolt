import { SlidersHorizontal } from "lucide-react";

const SettingsHeader = () => {
  return (
    <header className="settings-header">
      <span className="settings-header-icon" aria-hidden="true">
        <SlidersHorizontal size={22} />
      </span>
      <div className="settings-header-copy">
        <h1>Settings</h1>
        <p>
          Adjust your appearance, notifications, and data preferences.
        </p>
      </div>
    </header>
  );
};

export default SettingsHeader;