import { UserRoundPen, User } from "lucide-react";
import { formatDate } from "../../utils/format";
import ProfilePictureUploader from "./ProfilePictureUploader";

interface ProfileHeaderProps {
  first_name?: string;
  last_name?: string;
  role?: string;
  joinedDate?: string;
  avatar_url?: string;
  onClickEdit?: () => void;
}

const ProfileHeader = ({ 
  first_name = "User", 
  last_name = "", 
  role = "user", 
  joinedDate,
  avatar_url,
  onClickEdit
}: ProfileHeaderProps) => {
  const formattedDate =
    joinedDate && !Number.isNaN(new Date(joinedDate).getTime())
      ? formatDate(joinedDate)
      : "Recently";

  return (
    <section className="profile-card">
      <div className="profile-avatar-wrap">
        <div className="profile-avatar">
          {avatar_url ? (
            <img src={avatar_url} alt="" />
          ) : (
            <User size={38} aria-hidden="true" />
          )}
        </div>
        <ProfilePictureUploader />
      </div>
      <div className="profile-card-copy">
        <span className="profile-role">{role}</span>
        <h2>{first_name} {last_name}</h2>
        <p>Member since {formattedDate}</p>
      </div>
      <button
        type="button"
        onClick={onClickEdit}
        className="cv-button cv-button--secondary cv-focus-ring profile-edit-button"
      >
        <UserRoundPen size={17} aria-hidden="true" />
        Edit profile
      </button>
    </section>
  );
};

export default ProfileHeader;