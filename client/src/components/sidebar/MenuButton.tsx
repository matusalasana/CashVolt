import { Menu } from "lucide-react";

interface Props {
  onClickMenu: () => void;
}

const MenuButton = ({ onClickMenu }: Props) => {
  return (
    <button
      onClick={onClickMenu}
      className="mobile-menu-button cv-focus-ring"
      type="button"
      aria-label="Open more navigation"
    >
      <Menu size={18} aria-hidden="true" />
      <span>More</span>
    </button>
  );
};

export default MenuButton;