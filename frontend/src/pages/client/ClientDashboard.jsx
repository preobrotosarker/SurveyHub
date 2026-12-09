
import React from "react";
import { Link } from "react-router-dom";

function ClientDashboard() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const stats = [
    {
      title: "Total Surveys",
      value: "24",
      icon: "📋",
      color: "bg-blue-100 text-blue-600",
      change: "+12% from last month",
    },
    {
      title: "Total Responses",
      value: "1,250",
      icon: "👥",
      color: "bg-purple-100 text-purple-600",
      change: "+18% from last month",
    },
    {
      title: "Active Surveys",
      value: "08",
      icon: "📊",
      color: "bg-green-100 text-green-600",
      change: "Currently running",
    },
    {
      title: "Completed Surveys",
      value: "16",
      icon: "✅",
      color: "bg-orange-100 text-orange-600",
      change: "Successfully completed",
    },
  ];

  const surveys = [
    {
      name: "Customer Satisfaction Survey",
      category: "Customer Survey",
      responses: 320,
      status: "Active",
    },
    {
      name: "Student Feedback Survey",
      category: "Student Survey",
      responses: 245,
      status: "Active",
    },
    {
      name: "Employee Experience Survey",
      category: "Employee Survey",
      responses: 180,
      status: "Completed",
    },
    {
      name: "Market Research Survey",
      category: "Market Research",
      responses: 95,
      status: "Active",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      {/* Sidebar Background Overlay */}
{sidebarOpen && (
  <div
    onClick={() => setSidebarOpen(false)}
    className="fixed inset-0 bg-black/50 z-40"
  ></div>
)}
{/* Popup Sidebar */}
<aside
  className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#07152F] text-white flex flex-col transform transition-transform duration-300 ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
    <div className="px-5 py-6 border-b border-slate-800 flex items-start justify-between gap-3">
      {/* SurveyHub Logo */}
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

<div className="px-5 py-6">
  <p className="text-xs text-slate-500 uppercase mb-4">
    Main Menu
  </p>
  <nav className="space-y-2">

    <Link to="/client/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white">
      <span>▦</span> Dashboard
    </Link>

    <Link to="/client/create-survey" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800">
      <span>＋</span> Create Survey
    </Link>

    <Link to="/client/my-surveys" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800">
      <span>▤</span> My Surveys
    </Link>

    <Link to="/client/survey-responses" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800">
      <span>👥</span> Responses
    </Link>

    <Link to="/client/analytics-reports" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800">
      <span>▥</span> Analytics
    </Link>

    <Link to="/client/analytics-reports" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800">
      <span>▧</span> Reports
    </Link>

  </nav>
</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-5 flex items-center justify-between gap-4">
         {/* Left Side: Menu + Dashboard Title */}
          <div className="flex items-center gap-4 min-w-0">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="bg-blue-600 text-white w-10 h-10 rounded-lg shadow-md hover:bg-blue-700 transition shrink-0">
              ☰
            </button>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800">
              Dashboard
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Welcome back! Here's your survey overview.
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
              C
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Client User
              </p>
              <p className="text-xs text-slate-500">
                Survey Creator
              </p></div>
            </div>
          </div>
        </header>


        {/* Dashboard Body */}
        <div className="p-5 md:p-8">

          {/* Page Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Overview
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Track and manage all your surveys in one place.
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-blue-200 transition">
              + Create New Survey
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500 font-medium">
                    {item.title}
                  </p>

                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${item.color}`}>
                    {item.icon}
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-slate-800 mt-4">
                  {item.value}
                </h3>

                <p className="text-xs text-slate-500 mt-2">
                  {item.change}
                </p>
              </div>
            ))}

          </div>

          {/* Analytics and Quick Actions */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

            {/* Response Analytics */}
            <div className="xl:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg text-slate-800">
                    Response Analytics
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Survey response overview
                  </p>
                </div>

                <span className="text-sm bg-blue-50 text-blue-600 px-3 py-2 rounded-lg">
                  Last 7 Days
                </span>
              </div>

              <div className="h-52 flex items-end justify-around gap-3 border-b border-slate-200 pb-2">

                {[45, 70, 55, 90, 65, 80, 100].map((height, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">

                    <div
                      className="w-full max-w-12 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-lg hover:opacity-80 transition"
                      style={{ height: `${height}%` }}
                    ></div>

                    <span className="text-xs text-slate-400">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg">

              <h3 className="text-lg font-bold">
                Quick Actions
              </h3>

              <p className="text-blue-100 text-sm mt-2 mb-6">
                Manage your surveys quickly.
              </p>

              <div className="space-y-3">

                <button className="w-full bg-white text-blue-700 font-semibold p-3 rounded-xl text-left hover:bg-blue-50 transition">
                  ＋ Create New Survey
                </button>

                <button className="w-full bg-white/15 border border-white/20 text-white font-semibold p-3 rounded-xl text-left hover:bg-white/25 transition">
                  ▤ View My Surveys
                </button>

                <button className="w-full bg-white/15 border border-white/20 text-white font-semibold p-3 rounded-xl text-left hover:bg-white/25 transition">
                  ▥ View Analytics
                </button>

              </div>

            </div>

          </div>

          {/* Recent Surveys */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

            <div className="p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Recent Surveys
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Overview of your latest surveys.
                </p>
              </div>

              <button className="text-blue-600 font-semibold text-sm hover:underline">
                View All →
              </button>
            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[600px]">

                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-4">Survey Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Responses</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {surveys.map((survey, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition">

                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {survey.name}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {survey.category}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-700">
                        {survey.responses}
                      </td>

                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                          survey.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          {survey.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                          View
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* Footer */}
          <p className="text-center text-xs text-slate-400 mt-8">
            © 2026 SurveyHub. All rights reserved.
          </p>

        </div>

      </main>

    </div>
  );
}

export default ClientDashboard;
