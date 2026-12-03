import { Home, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <section className="not-found-content">
        <span className="not-found-icon" aria-hidden="true">
          <Search size={28} />
        </span>
        <p className="not-found-code">404</p>
        <h1>Page not found</h1>
        <p className="not-found-description">
          This page doesn’t exist or may have moved.
        </p>
        <div className="not-found-actions">
          <button
            type="button"
            className="cv-button cv-button--primary cv-focus-ring"
            onClick={() => navigate("/dashboard")}
          >
            <Home size={18} />
            Go to dashboard
          </button>
        </div>
      </section>
    </main>
  );
};

export default NotFound;