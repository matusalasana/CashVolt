import { WalletCards } from "lucide-react";

const SidebarHeader = () => {
  return (
    <div className="sidebar-brand">
      <span className="sidebar-brand-mark" aria-hidden="true">
        <WalletCards size={20} strokeWidth={1.8} />
      </span>
      <div>
        <h1>CashVolt</h1>
        <p>Track money simply</p>
      </div>
    </div>
  );
};

export default SidebarHeader;