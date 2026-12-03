import LogoutButton from "../components/LogoutButton";
import SettingsHeader from "../components/settings/SettingsHeader";
import GeneralSettings from "../components/settings/GeneralSettings";
import NotificationSection from "../components/settings/NotificationSection";
import ThemeSection from "../components/settings/ThemeSection";
import DataManagementSection from "../components/settings/DataManagementSection";

const Settings = () => {
  return (
    <main className="settings-page">
      <div className="settings-content">
        <SettingsHeader />
        <div className="settings-sections">
          <GeneralSettings />
          <NotificationSection />
          <ThemeSection />
          <DataManagementSection />
        </div>
        <div className="settings-logout">
          <LogoutButton />
        </div>
      </div>
    </main>
  );
};

export default Settings;