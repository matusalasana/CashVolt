import { useNavigate } from "react-router-dom";
import { useLogout } from "../hooks/useAuth";
import { Loader2, LogOut } from "lucide-react";

const LogoutButton = () => {
  const navigate = useNavigate();
  const { mutate: logoutUser, isPending } = useLogout();

  const handleLogout = () => {
    logoutUser(undefined, {
      onSuccess: () => navigate("/"),
    });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isPending}
      className="cv-button cv-button--secondary cv-focus-ring logout-button"
    >
      {isPending ? (
        <>
          <Loader2 className="cv-spin" aria-hidden="true" size={18} />
          Logging out
        </>
      ) : (
        <>
          <LogOut size={18} aria-hidden="true" />
          Log out
        </>
      )}
    </button>
  );
};

export default LogoutButton;