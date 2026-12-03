import { useState } from "react";
import ProfileHeader from "../components/profile/ProfileHeader";
import UserProfileForm from "../components/profile/UserProfileForm";
import ProfileNavigations from "../components/profile/ProfileNavigations";
import ProfilePreferences from "../components/profile/ProfilePreferences";
import { useAuth } from "../hooks/useAuth";
import { formatDate } from "../utils/format";

const Profile = () => {
  const { data: user, isLoading } = useAuth();
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (isLoading || !user) {
    return (
      <main className="profile-page" role="status" aria-label="Loading profile">
        <div className="profile-loader" />
        <div className="profile-loader profile-loader--large" />
      </main>
    );
  }

  const memberSince = Number.isNaN(new Date(user.created_at).getTime())
    ? "Recently"
    : formatDate(user.created_at);

  return (
    <main className="profile-page">
      <header className="profile-page-heading">
        <h1>Profile</h1>
        <p>Your personal information and preferences.</p>
      </header>
      <div className="profile-grid">
        <div className="profile-sidebar">
          <ProfileHeader
            first_name={user.first_name}
            last_name={user.last_name}
            role={user.role}
            joinedDate={user.created_at}
            avatar_url={user.profile_picture}
            onClickEdit={() => setIsEditOpen(true)}
          />
          <ProfileNavigations />
        </div>
        <div className="profile-content">
          <section className="profile-preferences" aria-labelledby="profile-details-title">
            <header>
              <h2 id="profile-details-title">Account details</h2>
              <p>
                These details identify your CashVolt account. Use Edit profile
                to update your name or email.
              </p>
            </header>
            <dl className="profile-detail-list">
              <div>
                <dt>Name</dt>
                <dd>{user.first_name} {user.last_name}</dd>
              </div>
              <div>
                <dt>Email address</dt>
                <dd>{user.email}</dd>
              </div>
              <div>
                <dt>Member since</dt>
                <dd>{memberSince}</dd>
              </div>
            </dl>
          </section>
          <UserProfileForm
            isEditOpen={isEditOpen}
            onClickClose={() => setIsEditOpen(false)}
          />
          <ProfilePreferences />
        </div>
      </div>
    </main>
  );
};

export default Profile;
