
import React, { useState } from "react";

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    {
      title: "Total Users",
      value: "1,250",
      icon: "👥",
      color: "bg-blue-100 text-blue-600",
      change: "+12.5%",
    },
    {
      title: "Total Clients",
      value: "320",
      icon: "🏢",
      color: "bg-purple-100 text-purple-600",
      change: "+8.2%",
    },
    {
      title: "Total Surveys",
      value: "845",
      icon: "📋",
      color: "bg-teal-100 text-teal-600",
      change: "+15.3%",
    },
    {
      title: "Total Responses",
      value: "12,580",
      icon: "📊",
      color: "bg-orange-100 text-orange-600",
      change: "+10.8%",
    },
  ];

  const activities = [
    {
      name: "Customer Satisfaction Survey",
      client: "ABC Company",
      responses: 320,
      status: "Active",
    },
    {
      name: "Student Feedback Survey",
      client: "XYZ Institute",
      responses: 245,
      status: "Active",
    },
    {
      name: "Employee Experience Survey",
      client: "Tech Solutions",
      responses: 180,
      status: "Completed",
    },
    {
      name: "Market Research Survey",
      client: "Global Research",
      responses: 95,
      status: "Active",
    },
  ];

  const menuItems = [
    { icon: "📊", label: "Dashboard" },
    { icon: "👥", label: "User Management" },
    { icon: "🏢", label: "Client Management" },
    { icon: "📁", label: "Survey Type Management" },
    { icon: "📝", label: "Survey Management" },
    { icon: "📈", label: "Response Monitoring" },
    { icon: "📉", label: "System Statistics" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar Background Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40">
        </div>
        )}
        {/* Popup Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#07152F] text-white flex flex-col transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
      {/* SurveyHub Logo */}
        <div className="px-5 py-6 border-b border-slate-800 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold">
            Survey<span className="text-blue-400">Hub</span>
          </h1>
            <p className="text-xs text-slate-400 mt-1 whitespace-nowrap">
              Survey Management Platform
            </p>
          </div>
          {/* Close Button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-9 h-9 shrink-0 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition">
            ✕
          </button>
        </div>
        {/* Navigation */}
        <div className="px-5 py-6">
          <p className="text-xs text-slate-500 uppercase mb-4">
            Main Menu
          </p>
          <nav className="space-y-2">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  index === 0
                  ? "bg-blue-600 text-white": "text-slate-300 hover:bg-slate-800"
                }`}>
                <span>{item.icon}</span>
                {item.label}</a>))}
          </nav>
        </div>
        {/* Bottom Menu */}
        <div className="mt-auto p-5 border-t border-slate-800">
          <a
            href="#settings"
            className="block px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-xl">
            ⚙️ Settings
          </a>
          <a
            href="/"
            className="block px-4 py-3 text-red-400 hover:bg-slate-800 rounded-xl">
            ↪ Logout</a>
          </div>
        </aside>
      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-5 flex items-center justify-between gap-4">
        {/* Left Side: Menu + Dashboard Title */}
          <div className="flex items-center gap-4 min-w-0">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="bg-blue-600 text-white w-10 h-10 rounded-lg shadow-md hover:bg-blue-700 transition shrink-0">
              ☰
            </button>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-800">
                Admin Dashboard
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Manage and monitor your SurveyHub platform.
              </p>
            </div>
          </div>
          {/* Right Side: Notification + Profile */}
          <div className="flex items-center gap-3 shrink-0">
            <button className="relative p-3 rounded-xl bg-slate-100 hover:bg-slate-200">
              🔔
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                A
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Administrator
                </p>
                <p className="text-xs text-slate-500">
                  Super Admin
                </p>
              </div>
            </div>
          </div>
        </header>
        <div className="p-5 md:p-8">

          {/* Welcome Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-800">
              Welcome, Admin! 👋
            </h3>
            <p className="text-slate-500 mt-2">
              Here's what's happening across your platform today.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <span className="text-sm font-semibold text-green-600">
                    {stat.change}
                  </span>
                </div>

                <p className="text-sm text-slate-500">{stat.title}</p>
                <h3 className="text-3xl font-extrabold text-slate-800 mt-2">
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>

          {/* Management Overview */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-5">
              Platform Management
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {menuItems.slice(1).map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{item.icon}</span>
                    <span className="text-blue-600 text-xl">↗</span>
                  </div>

                  <h4 className="font-bold text-slate-800 text-lg">
                    {item.label}
                  </h4>

                  <p className="text-sm text-slate-500 mt-2">
                    Manage and monitor {item.label.toLowerCase()}.
                  </p>

                  <button className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-800">
                    Manage Now →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Surveys Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Recent Surveys
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Overview of recently created surveys.
                </p>
              </div>

              <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
                View All Surveys
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-4">Survey Name</th>
                    <th className="px-6 py-4">Client</th>
                    <th className="px-6 py-4">Responses</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {activities.map((survey, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 font-semibold text-slate-700 whitespace-nowrap">
                        {survey.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                        {survey.client}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                        {survey.responses}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            survey.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {survey.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center text-sm text-slate-400 mt-10 pb-4">
            © 2026 SurveyHub. All rights reserved.
          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
