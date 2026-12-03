import { NavLink } from "react-router-dom";
import { UserRound } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import SidebarHeader from "./SidebarHeader";
import { navigationLinks } from "./navigationLinks";

const LargeDevicesSidebar = () => {
  const { data: user } = useAuth();

  return (
    <aside className="sidebar-desktop">
      <SidebarHeader />
      <nav className="sidebar-navigation" aria-label="Main navigation">
        {navigationLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `cv-focus-ring${isActive ? " is-active" : ""}`
            }
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-user">
        {user?.profile_picture ? (
          <img src={user.profile_picture} alt="" />
        ) : (
          <span className="sidebar-user-avatar" aria-hidden="true">
            <UserRound size={18} />
          </span>
        )}
        <span>
          {[user?.first_name, user?.last_name].filter(Boolean).join(" ")}
        </span>
      </div>
    </aside>
  );
};

export default LargeDevicesSidebar;
