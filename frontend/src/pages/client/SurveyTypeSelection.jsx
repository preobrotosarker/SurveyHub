
import React, { useState } from "react";

function SurveyTypeSelection() {
  const [selectedType, setSelectedType] = useState("");

  const surveyTypes = [
    {
      id: "customer-feedback",
      title: "Customer Feedback",
      description: "Collect feedback and understand customer satisfaction.",
      icon: "💬",
      color: "blue",
    },
    {
      id: "academic-research",
      title: "Academic Research",
      description: "Create surveys for academic and educational research.",
      icon: "🎓",
      color: "violet",
    },
    {
      id: "market-research",
      title: "Market Research",
      description: "Understand market trends and customer preferences.",
      icon: "📊",
      color: "emerald",
    },
    {
      id: "employee-survey",
      title: "Employee Survey",
      description: "Gather employee opinions and workplace feedback.",
      icon: "👥",
      color: "orange",
    },
    {
      id: "event-survey",
      title: "Event Survey",
      description: "Collect opinions about events and experiences.",
      icon: "🎉",
      color: "pink",
    },
    {
      id: "general-survey",
      title: "General Survey",
      description: "Create a custom survey for any purpose.",
      icon: "📝",
      color: "cyan",
    },
  ];

  const handleContinue = () => {
    if (!selectedType) {
      alert("Please select a survey type first!");
      return;
    }

    alert("Survey type selected: " + selectedType);
  };

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 border-blue-200",
    violet: "bg-violet-50 text-violet-600 border-violet-200",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-200",
    orange: "bg-orange-50 text-orange-600 border-orange-200",
    pink: "bg-pink-50 text-pink-600 border-pink-200",
    cyan: "bg-cyan-50 text-cyan-600 border-cyan-200",
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5">
        <h1 className="text-2xl font-bold text-slate-800">
          Survey Type Selection
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Choose the type of survey you want to create.
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6 md:p-10">

        {/* Introduction */}
        <div className="mb-8">
          <span className="text-sm font-semibold text-blue-600">
            SURVEY SETUP
          </span>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Choose Your Survey Type
          </h2>

          <p className="text-slate-500 mt-2 max-w-2xl">
            Select a survey category that matches your goals.
            You can customize your questions in the next step.
          </p>
        </div>

        {/* Survey Type Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {surveyTypes.map((type) => (
            <button
              type="button"
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`text-left bg-white rounded-2xl p-6 border-2 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                selectedType === type.id
                  ? "border-blue-600 shadow-lg ring-2 ring-blue-100"
                  : "border-slate-200 shadow-sm hover:border-blue-300"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border ${colorStyles[type.color]}`}>
                  {type.icon}
                </div>

                {selectedType === type.id && (
                  <span className="text-blue-600 font-bold text-xl">
                    ✓
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-800 mt-5">
                {type.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-6">
                {type.description}
              </p>

              <p className={`text-sm font-semibold mt-5 ${
                selectedType === type.id
                  ? "text-blue-600"
                  : "text-slate-400"
              }`}>
                {selectedType === type.id ? "Selected ✓" : "Select Survey Type →"}
              </p>
            </button>
          ))}

        </div>

        {/* Continue Section */}
        <div className="mt-10 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-5">

          <div>
            <h3 className="font-bold text-slate-800">
              Ready for the next step?
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              {selectedType
                ? "Your survey type has been selected."
                : "Please select a survey type to continue."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition"
          >
            Continue →
          </button>

        </div>

      </main>
    </div>
  );
}

export default SurveyTypeSelection;
