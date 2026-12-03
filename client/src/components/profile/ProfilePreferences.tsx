
const ProfilePreferences = () => {
  return (
    <section className="profile-preferences">
      <header>
        <h2>Email preferences</h2>
        <p>Choose the account updates you want to receive.</p>
      </header>
      <label className="profile-preference">
        <span>
          <strong>Weekly summary</strong>
          <small>A snapshot of your spending every Monday.</small>
        </span>
        <input type="checkbox" className="profile-checkbox cv-focus-ring" defaultChecked />
      </label>
      <label className="profile-preference">
        <span>
          <strong>Budget alerts</strong>
          <small>A notice when a budget reaches 80%.</small>
        </span>
        <input type="checkbox" className="profile-checkbox cv-focus-ring" defaultChecked />
      </label>
    </section>
  )
};

export default ProfilePreferences;