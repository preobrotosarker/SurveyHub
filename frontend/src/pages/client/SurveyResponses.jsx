
import React, { useState } from "react";

function SurveyResponses() {
  const [activeFilter, setActiveFilter] = useState("All");

  const responses = [
    {
      id: 1,
      name: "Customer Satisfaction Survey",
      respondent: "John Smith",
      email: "john@example.com",
      date: "Dec 05, 2026",
      status: "Completed",
    },
    {
      id: 2,
      name: "Student Learning Experience",
      respondent: "Sarah Johnson",
      email: "sarah@example.com",
      date: "Dec 04, 2026",
      status: "Completed",
    },
    {
      id: 3,
      name: "Market Research Survey",
      respondent: "Michael Brown",
      email: "michael@example.com",
      date: "Dec 03, 2026",
      status: "Pending",
    },
    {
      id: 4,
      name: "Employee Feedback Form",
      respondent: "Emily Davis",
      email: "emily@example.com",
      date: "Dec 02, 2026",
      status: "Completed",
    },
    {
      id: 5,
      name: "Event Experience Survey",
      respondent: "David Wilson",
      email: "david@example.com",
      date: "Dec 01, 2026",
      status: "Pending",
    },
  ];

  const filteredResponses =
    activeFilter === "All"
      ? responses
      : responses.filter((response) => response.status === activeFilter);

  const handleView = (response) => {
    alert(
      `Survey: ${response.name}\nRespondent: ${response.respondent}\nEmail: ${response.email}\nStatus: ${response.status}`
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Survey Responses
          </h1>
          <p className="text-slate-500 mt-2">
            View and manage responses collected from your surveys.
          </p>
        </div>

        <button
          onClick={() => alert("Export feature will be available later!")}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition"
        >
          ↓ Export Responses
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Total Responses</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">485</h2>
          <p className="text-sm text-blue-600 mt-2">Across all surveys</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Completed</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">3</h2>
          <p className="text-sm text-slate-500 mt-2">Sample records</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Pending</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-2">2</h2>
          <p className="text-sm text-slate-500 mt-2">Sample records</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Surveys</p>
          <h2 className="text-3xl font-bold text-violet-600 mt-2">5</h2>
          <p className="text-sm text-slate-500 mt-2">With sample responses</p>
        </div>
      </div>

      {/* Response List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 md:p-7">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              All Responses
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Review individual survey submissions.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Completed", "Pending"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-slate-200 text-sm text-slate-500">
                <th className="py-4 px-3">Survey Name</th>
                <th className="py-4 px-3">Respondent</th>
                <th className="py-4 px-3">Email</th>
                <th className="py-4 px-3">Date</th>
                <th className="py-4 px-3">Status</th>
                <th className="py-4 px-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredResponses.map((response) => (
                <tr
                  key={response.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition"
                >
                  <td className="py-4 px-3 font-semibold text-slate-700">
                    {response.name}
                  </td>
                  <td className="py-4 px-3 text-slate-600">
                    {response.respondent}
                  </td>
                  <td className="py-4 px-3 text-slate-500">
                    {response.email}
                  </td>
                  <td className="py-4 px-3 text-slate-500">
                    {response.date}
                  </td>
                  <td className="py-4 px-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        response.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {response.status}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <button
                      onClick={() => handleView(response)}
                      className="text-blue-600 font-semibold hover:text-blue-800"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredResponses.length === 0 && (
            <p className="text-center text-slate-500 py-8">
              No responses found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SurveyResponses;
