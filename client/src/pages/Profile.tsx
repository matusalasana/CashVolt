import { useState } from "react";
import ProfileHeader from "../components/profile/ProfileHeader";
import UserProfileForm from "../components/profile/UserProfileForm";
import ProfileNavigations from "../components/profile/ProfileNavigations";
import ProfilePreferences from "../components/profile/ProfilePreferences";
import { useAuth } from "../hooks/useAuth";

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
