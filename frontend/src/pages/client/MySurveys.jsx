
import React, { useState } from "react";

function MySurveys() {
  const [activeFilter, setActiveFilter] = useState("All");

  const surveys = [
    {
      id: 1,
      title: "Customer Satisfaction Survey",
      category: "Customer Feedback",
      responses: 125,
      date: "Dec 05, 2026",
      status: "Published",
    },
    {
      id: 2,
      title: "Student Learning Experience",
      category: "Education",
      responses: 86,
      date: "Dec 02, 2026",
      status: "Published",
    },
    {
      id: 3,
      title: "Market Research Survey",
      category: "Market Research",
      responses: 0,
      date: "Nov 28, 2026",
      status: "Draft",
    },
    {
      id: 4,
      title: "Employee Feedback Form",
      category: "Employee Survey",
      responses: 64,
      date: "Nov 20, 2026",
      status: "Closed",
    },
    {
      id: 5,
      title: "Event Experience Survey",
      category: "Event Survey",
      responses: 210,
      date: "Nov 15, 2026",
      status: "Published",
    },
  ];

  const filters = ["All", "Published", "Draft", "Closed"];

  const filteredSurveys =
    activeFilter === "All"
      ? surveys
      : surveys.filter((survey) => survey.status === activeFilter);

  const statusStyles = {
    Published: "bg-emerald-100 text-emerald-700",
    Draft: "bg-amber-100 text-amber-700",
    Closed: "bg-slate-200 text-slate-600",
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5">
        <h1 className="text-2xl font-bold text-slate-800">
          My Surveys
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage and monitor all your created surveys.
        </p>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-10">

        {/* Introduction */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
          <div>
            <span className="text-sm font-semibold text-blue-600">
              SURVEY MANAGEMENT
            </span>
            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              Your Surveys
            </h2>
            <p className="text-slate-500 mt-2">
              View, organize and track your survey activities.
            </p>
          </div>

          <a
            href="/client/create-survey"
            className="inline-flex justify-center items-center px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 transition"
          >
            + Create New Survey
          </a>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500">Total Surveys</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-2">05</h3>
            <p className="text-xs text-blue-600 mt-2">All created surveys</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500">Published</p>
            <h3 className="text-3xl font-bold text-emerald-600 mt-2">03</h3>
            <p className="text-xs text-slate-500 mt-2">Currently active</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500">Drafts</p>
            <h3 className="text-3xl font-bold text-amber-600 mt-2">01</h3>
            <p className="text-xs text-slate-500 mt-2">Not published yet</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500">Total Responses</p>
            <h3 className="text-3xl font-bold text-violet-600 mt-2">485</h3>
            <p className="text-xs text-slate-500 mt-2">Across all surveys</p>
          </div>

        </div>

        {/* Survey List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          {/* Filter Header */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  All Surveys
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {filteredSurveys.length} survey(s) found
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      activeFilter === filter
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Survey Cards */}
          <div className="divide-y divide-slate-100">

            {filteredSurveys.map((survey) => (
              <div
                key={survey.id}
                className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-slate-50 transition"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
                    📝
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-800">
                      {survey.title}
                    </h4>

                    <p className="text-sm text-slate-500 mt-1">
                      {survey.category}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400">
                      <span>📅 {survey.date}</span>
                      <span>👥 {survey.responses} Responses</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${statusStyles[survey.status]}`}>
                    {survey.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => alert(`Viewing: ${survey.title}`)}
                    className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-100 transition"
                  >
                    View
                  </button>

                  <button
                    type="button"
                    onClick={() => alert(`Editing: ${survey.title}`)}
                    className="px-4 py-2 rounded-lg border border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => alert(`More actions for: ${survey.title}`)}
                    className="px-3 py-2 rounded-lg text-slate-500 hover:bg-slate-100 transition"
                  >
                    ⋮
                  </button>
                </div>

              </div>
            ))}

            {filteredSurveys.length === 0 && (
              <div className="p-10 text-center text-slate-500">
                No surveys found in this category.
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}
export default MySurveys;
