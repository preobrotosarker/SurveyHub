
import React, { useState } from "react";

function AnalyticsReports() {
  const [selectedPeriod, setSelectedPeriod] = useState("Last 7 Days");

  const surveyStats = [
    { title: "Total Responses", value: "485", change: "+12.5%", color: "blue" },
    { title: "Total Surveys", value: "12", change: "+2 this month", color: "violet" },
    { title: "Completion Rate", value: "87.5%", change: "+5.2%", color: "green" },
    { title: "Average Rating", value: "4.6/5", change: "+0.4", color: "orange" },
  ];

  const surveyPerformance = [
    { name: "Customer Satisfaction", responses: 125, percentage: 85 },
    { name: "Student Learning Experience", responses: 86, percentage: 65 },
    { name: "Market Research", responses: 100, percentage: 75 },
    { name: "Employee Feedback", responses: 64, percentage: 50 },
    { name: "Event Experience", responses: 110, percentage: 90 },
  ];

  const activity = [
    { label: "Monday", value: 45 },
    { label: "Tuesday", value: 70 },
    { label: "Wednesday", value: 55 },
    { label: "Thursday", value: 90 },
    { label: "Friday", value: 65 },
    { label: "Saturday", value: 80 },
    { label: "Sunday", value: 40 },
  ];

  const maxActivity = Math.max(...activity.map((item) => item.value));

  const handleExport = (format) => {
    alert(`${format} report export will be available after backend integration.`);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Analytics & Reports
          </h1>
          <p className="text-slate-500 mt-2">
            Track survey performance and understand your response data.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleExport("PDF")}
            className="bg-white border border-slate-200 text-slate-700 px-5 py-3 rounded-xl font-semibold hover:bg-slate-50 transition"
          >
            ↓ Export PDF
          </button>

          <button
            onClick={() => handleExport("Excel")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
          >
            ↓ Export Excel
          </button>
        </div>
      </div>

      {/* Period Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-7">
        <span className="text-sm font-semibold text-slate-600">
          Report Period:
        </span>

        {["Last 7 Days", "Last 30 Days", "Last 3 Months", "This Year"].map(
          (period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                selectedPeriod === period
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {period}
            </button>
          )
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {surveyStats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
          >
            <p className="text-sm text-slate-500">{stat.title}</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-3">
              {stat.value}
            </h2>
            <p className="text-sm text-green-600 font-medium mt-3">
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Weekly Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              Response Activity
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Weekly response overview
            </p>
          </div>

          <div className="flex items-end justify-between gap-3 h-56 border-b border-slate-200 pb-2">
            {activity.map((item) => (
              <div
                key={item.label}
                className="flex-1 flex flex-col items-center justify-end h-full gap-2"
              >
                <span className="text-xs font-semibold text-slate-600">
                  {item.value}
                </span>
                <div
                  className="w-full max-w-12 bg-gradient-to-t from-blue-600 to-indigo-400 rounded-t-lg hover:opacity-80 transition"
                  style={{
                    height: `${(item.value / maxActivity) * 75}%`,
                  }}
                ></div>
                <span className="text-xs text-slate-500">
                  {item.label.slice(0, 3)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Survey Performance */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              Survey Performance
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Responses collected by survey
            </p>
          </div>

          <div className="space-y-6">
            {surveyPerformance.map((survey) => (
              <div key={survey.name}>
                <div className="flex justify-between gap-3 mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    {survey.name}
                  </span>
                  <span className="text-sm font-semibold text-slate-600">
                    {survey.responses}
                  </span>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 h-3 rounded-full transition-all"
                    style={{ width: `${survey.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Summary */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 rounded-2xl p-7 md:p-9 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold">Survey Insights</h2>
            <p className="text-blue-100 mt-2 max-w-2xl">
              Review response trends, monitor survey engagement, and use
              performance insights to improve your future surveys.
            </p>
          </div>

          <button
            onClick={() => handleExport("Detailed")}
            className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition whitespace-nowrap"
          >
            Generate Report →
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsReports;
