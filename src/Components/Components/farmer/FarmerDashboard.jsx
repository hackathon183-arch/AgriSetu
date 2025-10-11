import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Sidebar } from "../Sidebar";
import { Chatbot } from "../Chatbot";

export const FarmerDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
   
    localStorage.removeItem("agrisetu_user");
    navigate("/login");
  };

  const handleSidebarToggle = (isOpen) => {
    setSidebarOpen(isOpen);
  };

  return (
    <div className="flex h-screen bg-gray-100">
 
      <Sidebar
        userType="farmer"
        onLogout={handleLogout}
        onToggle={handleSidebarToggle}
      />

   
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
    
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
        <Chatbot />
      </div>
    </div>
  );
};
