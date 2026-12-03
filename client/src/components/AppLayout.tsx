import Sidebar from "./sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";

const AppLayout = () => {
  return (
    <div className="app-layout">
      <div className="app-shell">
        <Sidebar />
        <main className="app-main">
          <Topbar />
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;