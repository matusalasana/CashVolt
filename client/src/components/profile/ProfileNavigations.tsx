import {
  User,
  Wallet,
  Bell,
  ShieldCheck
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

const ProfileNavigations = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      section: "Account",
      items: [
        { path: "/profile", icon: User, label: "Personal information" },
        { path: "/profile/payment-methods", icon: Wallet, label: "Payment methods" },
      ],
    },
    {
      section: "Preferences",
      items: [
        { path: "/profile/notifications", icon: Bell, label: "Notifications" },
      ],
    },
    {
      section: "Security",
      items: [
        { path: "/profile/security", icon: ShieldCheck, label: "Security" },
      ],
    },
  ];

  return (
    <nav className="profile-navigation" aria-label="Profile sections">
      <ul>
        {navItems.map((group) => (
          <li key={group.section} className="profile-navigation-group">
            <h2>{group.section}</h2>
            <ul>
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => navigate(item.path)}
                      className={`cv-focus-ring${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <Icon size={17} aria-hidden="true" />
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default ProfileNavigations;