import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Package,
  DollarSign,
  Calendar,
  LogOut,
  Menu,
  X,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

export const Sidebar = ({ userType, onLogout, onToggle }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [user, setUser] = useState(null);

  // Detect window resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("agrisetu_user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.type === "farmer") {
        setUser(parsedUser.data);
      }
    }
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    if (onToggle) onToggle(!isOpen);
  };

  const links =
    userType === "farmer"
      ? [
          { path: "/farmer/dashboard", label: "Dashboard", icon: <Home /> },
          { path: "/farmer/dashboard#your-crops-section", label: "My Crops", icon: <Package /> },
        ]
      : [
          { path: "/wholesaler/dashboard", label: "Dashboard", icon: <Home /> },
          { path: "/wholesaler/dashboard/orders", label: "Orders", icon: <Package /> },
          { path: "/wholesaler/dashboard/payments", label: "Payments", icon: <DollarSign /> },
          { path: "/wholesaler/dashboard/schedule", label: "Delivery Calendar", icon: <Calendar /> },
        ];

  return (
    <>
      {/* Mobile Header */}
      {isMobile && (
        <div className="flex justify-between items-center bg-gradient-to-r from-[#6FCF97] to-[#34D399] text-white p-4 shadow-md md:hidden rounded-b-2xl">
          <span className="font-semibold tracking-wide text-lg drop-shadow-sm">
            {userType === "farmer" ? "Farmer Panel" : "Wholesaler Panel"}
          </span>
          <button
            onClick={toggleSidebar}
            className="transition-transform hover:scale-110"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-screen z-50
          backdrop-blur-2xl bg-gradient-to-b from-[#F9FAFB]/95 to-[#E8F5E9]/95
          border-r border-[#E0E0E0]/60 shadow-[0_4px_24px_rgba(0,0,0,0.06)]
          flex flex-col transition-all duration-500 ease-in-out
          ${isOpen ? "w-64" : "w-20"}
          ${isMobile ? `transform ${isOpen ? "translate-x-0" : "-translate-x-full"}` : ""}
        `}
      >
        {/* Toggle Button (Desktop) */}
        <div className="hidden md:flex justify-end p-3">
          <button
            onClick={toggleSidebar}
            className="text-gray-500 hover:text-[#34D399] transition-transform duration-300 hover:rotate-180"
          >
            {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-[#C9E4D8]">
          {links.map((link) => {
            const isActive = location.pathname + location.hash === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => {
                  if (isMobile) toggleSidebar();
                }}
                className={`
                  flex items-center px-4 py-3 rounded-xl cursor-pointer transition-all duration-300
                  ${isActive
                    ? "bg-gradient-to-r from-[#6FCF97] to-[#34D399] text-white shadow-md shadow-[#6FCF97]/40"
                    : "text-gray-700 hover:bg-[#D1FAE5]/60 hover:text-[#166534]"
                  }
                  group
                `}
              >
                <span
                  className={`mr-3 transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? "text-white" : "text-[#34D399]"
                  }`}
                >
                  {link.icon}
                </span>
                {isOpen && (
                  <span className={`transition-all duration-300 ${isActive ? "font-semibold" : ""}`}>
                    {link.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Profile Section */}
        <div
          className={`flex items-center px-4 py-3 mt-2 border-t border-[#E0E0E0]/70 transition-all duration-300 ${
            isOpen ? "justify-start space-x-3" : "justify-center"
          }`}
        >
          <div className="relative">
            <img
              src={user?.photo || "https://i.pravatar.cc/100?img=12"}
              alt="Profile"
              className="w-10 h-10 rounded-full border border-white shadow-md shadow-[#6FCF97]/30"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#6FCF97] rounded-full border border-white"></span>
          </div>
          {isOpen && (
            <div className="flex flex-col">
              <span className="font-semibold text-gray-800 text-sm">
                {user?.name || (userType === "farmer" ? "Farmer" : "Wholesaler")}
              </span>
              <span className="text-xs text-gray-500">
                {userType === "farmer" ? "Farmer" : "Wholesaler"}
              </span>
            </div>
          )}
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className={`
            flex items-center justify-center md:justify-start mx-4 mb-6 px-4 py-3 rounded-xl
            bg-gradient-to-r from-rose-500 to-red-500 text-white font-medium
            hover:shadow-lg hover:shadow-rose-300/40 hover:scale-[1.03]
            transition-all duration-300
          `}
        >
          <LogOut className="mr-2" />
          {isOpen && "Logout"}
        </button>
      </div>

      {/* Overlay (Mobile) */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 animate-fadeIn"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};
