import { Outlet } from "react-router";
import { Sidebar } from "../components/sidebar";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen pb-16 md:pb-0 ">
      {/* Sidebar on the left */}
      <Sidebar />
      {/* Main content */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-100 dark:bg-gray-900">
        <div className="container py-1 my-0 px-6 mx-auto xl:mx-0 relative">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
