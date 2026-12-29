import { Outlet } from "react-router-dom";
import SideBar from "./sideBar";

export default function DashboardLayout() {
  return (
    <div className="admin-shell">
      <SideBar />
      <div className="admin-main-wrap">
        <Outlet />
      </div>
    </div>
  );
}
