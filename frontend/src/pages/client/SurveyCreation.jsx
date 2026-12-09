
import React, { useState } from "react";

function SurveyCreation() {
  const [surveyTitle, setSurveyTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!surveyTitle.trim() || !description.trim() || !category || !startDate || !endDate) {
      alert("Please fill in all fields!");
      return;
    }

    if (endDate < startDate) {
      alert("End date cannot be earlier than start date!");
      return;
    }

    alert("Survey details saved successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5">
        <h1 className="text-2xl font-bold text-slate-800">
          Create New Survey
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Set up your survey and start collecting valuable responses.
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6 md:p-10">

        {/* Page Introduction */}
        <div className="mb-8">
          <span className="text-sm font-semibold text-blue-600">
            SURVEY CREATION
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Let's Create Your Survey
          </h2>
          <p className="text-slate-500 mt-2">
            Provide the basic information about your survey below.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Survey Title */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Survey Title
              </label>
              <input
                type="text"
                value={surveyTitle}
                onChange={(e) => setSurveyTitle(e.target.value)}
                placeholder="Enter your survey title"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Survey Description
              </label>
              <textarea
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the purpose of your survey..."
                className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Survey Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a category</option>
                <option value="Education">Education</option>
                <option value="Business">Business</option>
                <option value="Customer Feedback">Customer Feedback</option>
                <option value="Research">Research</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-5 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setSurveyTitle("");
                  setDescription("");
                  setCategory("");
                  setStartDate("");
                  setEndDate("");
                }}
                className="px-6 py-3 rounded-xl border border-slate-300 text-slate-600 font-semibold hover:bg-slate-100 transition"
              >
                Reset
              </button>

              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition"
              >
                Save Survey Details →
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

export default SurveyCreation;
