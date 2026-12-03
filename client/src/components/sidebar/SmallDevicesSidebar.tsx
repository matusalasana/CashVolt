import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Plus, UserRound } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import SidebarHeader from "./SidebarHeader";
import { mobileNavigationLinks, navigationLinks } from "./navigationLinks";

interface Props {
  isMenuOpen: boolean;
  onClose: () => void;
}

const MobileSidebar = ({ isMenuOpen, onClose }: Props) => {
  const { data: user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const openTransactionForm = () => {
    if (location.pathname === "/transactions") {
      window.dispatchEvent(new Event("cashvolt:open-transaction-create"));
    } else {
      navigate("/transactions", { state: { openCreateTransaction: true } });
    }
    onClose();
  };

  return (
    <>
      <nav className="mobile-bottom-nav" aria-label="Main navigation">
        {mobileNavigationLinks.slice(0, 2).map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `cv-focus-ring${isActive ? " is-active" : ""}`
            }
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label === "Dashboard" ? "Home" : label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          className="mobile-add-button cv-focus-ring"
          onClick={openTransactionForm}
          aria-label="Add transaction"
        >
          <span><Plus size={20} aria-hidden="true" /></span>
          <span>Add</span>
        </button>
        {mobileNavigationLinks.slice(2).map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `cv-focus-ring${isActive ? " is-active" : ""}`
            }
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div
        className={`mobile-drawer-layer${isMenuOpen ? " is-open" : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <button
          className="mobile-drawer-backdrop"
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          tabIndex={-1}
        />
        <aside className="mobile-drawer" aria-label="More navigation">
          <SidebarHeader />
          <nav className="sidebar-navigation" aria-label="More pages">
            {navigationLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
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
      </div>
    </>
  );
};

export default MobileSidebar;
