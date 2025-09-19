import { useGetAdminDashboardDataQuery, useLogoutAdminMutation } from "../../app/ApiSlice";
import { Sidebar } from "./Sidebar";
import toast from "react-hot-toast";
import { useState } from "react";

export const AdminDashboard = () => {
  const { data, isLoading, error } = useGetAdminDashboardDataQuery();
  const [LogoutAdmin] = useLogoutAdminMutation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await LogoutAdmin().unwrap();
      localStorage.removeItem("adminToken");
      toast.success("Logged Out Successfully.");
      window.location.href = "/api/admin/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isLoading) {
    return <p className="text-center py-6">Loading admin dashboard...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-6 text-red-500">
        Failed to load admin dashboard
      </p>
    );
  }

  const welcomeMessageTitle =
    data?.adminDashboardData[0]?.welcomeMessage?.title;
  const welcomeMessageSubTitle =
    data?.adminDashboardData[0]?.welcomeMessage?.subtitle;
  const navlinks = data?.adminDashboardData[0]?.navbarLinks;
  const cards = data?.adminDashboardData[0]?.cards;

  return (
    <div className="flex min-h-screen font-poppins bg-gray-100">
      {/* Sidebar (responsive) */}
<div
  className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-200 ease-in-out
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
>
  {/* Close button for mobile */}
  <div className="flex justify-end p-4 md:hidden">
    <button
      onClick={() => setSidebarOpen(false)}
      className="p-2 rounded-full hover:bg-gray-200"
    >
      <img
        src="/images/newicons/cross.png"
        alt="Close"
        className="w-6 h-6"
      />
    </button>
  </div>

  {/* Scrollable nav */}
  <div className="h-[calc(100vh-64px)] overflow-y-auto">
    <Sidebar navlinks={navlinks} activePath="/api/adminDashboard" />
  </div>
</div>


      {/* Main content */}
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded bg-gray-200"
            onClick={() => setSidebarOpen(true)}
          >
            <img
              src="/images/newicons/menuIcon.png"
              alt="Menu"
              className="w-6 h-6"
            />
          </button>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700">
            Dashboard
          </h2>

          <form onSubmit={handleLogout} method="POST">
            <button type="submit" className="p-0 m-0 cursor-pointer">
              <img
                src="/images/newicons/adminLogout.png"
                alt="Logout"
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
            </button>
          </form>
        </div>

        {/* Welcome message */}
        <div className="bg-gradient-to-r from-pink-100 to-pink-50 p-4 sm:p-6 rounded-xl shadow mb-6 text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#d6336c] mb-2">
            {welcomeMessageTitle}
          </h3>
          <p className="text-gray-600 text-sm sm:text-base">
            {welcomeMessageSubTitle}
          </p>
        </div>

        {/* Cards (responsive grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
          {cards?.map((card, idx) => (
            <div
              key={idx}
              className="bg-white p-4 sm:p-6 rounded-xl shadow text-center"
            >
              <h3 className="text-[#f195b2] font-semibold mb-2 text-sm sm:text-base">
                {card.title}
              </h3>
              <p className="text-xl sm:text-2xl font-bold">{card.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
