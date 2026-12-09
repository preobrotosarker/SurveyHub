
import React, { useState } from "react";

function SurveyPreview() {
  const [answers, setAnswers] = useState({});

  const survey = {
    title: "Customer Satisfaction Survey",
    description:
      "We value your feedback. Please answer the following questions to help us improve our services.",
    questions: [
      {
        id: 1,
        title: "How satisfied are you with our service?",
        type: "Multiple Choice",
        options: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied"],
        required: true,
      },
      {
        id: 2,
        title: "Which features do you like most?",
        type: "Checkbox",
        options: ["Quality", "Price", "Customer Support", "Delivery"],
        required: true,
      },
      {
        id: 3,
        title: "What is your name?",
        type: "Short Answer",
        required: false,
      },
      {
        id: 4,
        title: "How can we improve our service?",
        type: "Long Answer",
        required: false,
      },
      {
        id: 5,
        title: "Would you recommend our service to others?",
        type: "Yes / No",
        required: true,
      },
      {
        id: 6,
        title: "Rate your overall experience",
        type: "Rating Scale",
        required: true,
      },
    ],
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: value,
    }));
  };

  const handleCheckboxChange = (questionId, option) => {
    const currentAnswers = answers[questionId] || [];

    const updatedAnswers = currentAnswers.includes(option)
      ? currentAnswers.filter((item) => item !== option)
      : [...currentAnswers, option];

    handleAnswerChange(questionId, updatedAnswers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("This is a preview. Responses are not being submitted.");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Survey Preview
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            See how your survey will appear to respondents.
          </p>
        </div>

        <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
          👁 Preview Mode
        </span>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 md:p-10">

        {/* Survey Information */}
        <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-2xl p-7 md:p-10 text-white shadow-lg mb-7">          <span className="text-xs font-bold tracking-widest text-blue-100">
            SURVEYHUB
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            {survey.title}
          </h2>

          <p className="text-blue-100 mt-4 leading-7">
            {survey.description}
          </p>

          <div className="flex flex-wrap gap-4 mt-6 text-sm text-blue-100">
            <span>📝 {survey.questions.length} Questions</span>
            <span>⏱ Estimated time: 5 minutes</span>
          </div>
        </div>

        {/* Questions Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {survey.questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white rounded-2xl p-6 md:p-7 border border-slate-200 shadow-sm"
            >
              <div className="flex items-start gap-3 mb-5">
                <span className="w-9 h-9 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  {index + 1}
                </span>

                <div>
                  <h3 className="font-bold text-slate-800 leading-6">
                    {question.title}
                    {question.required && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </h3>

                  <p className="text-xs text-slate-400 mt-1">
                    {question.type}
                  </p>
                </div>
              </div>

              {/* Multiple Choice */}
              {question.type === "Multiple Choice" && (
                <div className="space-y-3 pl-12">
                  {question.options.map((option) => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer text-slate-600">
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={answers[question.id] === option}
                        onChange={() =>
                          handleAnswerChange(question.id, option)
                        }
                        className="w-4 h-4 accent-blue-600"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {/* Checkbox */}
              {question.type === "Checkbox" && (
                <div className="space-y-3 pl-12">
                  {question.options.map((option) => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer text-slate-600">
                      <input
                        type="checkbox"
                        checked={(answers[question.id] || []).includes(option)}
                        onChange={() =>
                          handleCheckboxChange(question.id, option)
                        }
                        className="w-4 h-4 accent-blue-600"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {/* Short Answer */}
              {question.type === "Short Answer" && (
                <input
                  type="text"
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswerChange(question.id, e.target.value)
                  }
                  placeholder="Your answer..."
                  className="w-full md:w-3/4 ml-12 px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}

              {/* Long Answer */}
              {question.type === "Long Answer" && (
                <textarea
                  rows="4"
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswerChange(question.id, e.target.value)
                  }
                  placeholder="Write your answer here..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              )}

              {/* Yes / No */}
              {question.type === "Yes / No" && (
                <div className="flex gap-8 pl-12">
                  {["Yes", "No"].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer text-slate-600">
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={answers[question.id] === option}
                        onChange={() =>
                          handleAnswerChange(question.id, option)
                        }
                        className="w-4 h-4 accent-blue-600"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {/* Rating Scale */}
              {question.type === "Rating Scale" && (
                <div className="flex flex-wrap gap-3 pl-12">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      type="button"
                      key={rating}
                      onClick={() =>
                        handleAnswerChange(question.id, rating)
                      }
                      className={`w-11 h-11 rounded-xl border font-semibold transition ${
                        answers[question.id] === rating
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-slate-200 text-slate-600 hover:border-blue-500"
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Preview Submit */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              This is a preview. Your answers will not be saved.
            </p>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 transition"
            >
              Preview Submit →
            </button>
          </div>

        </form>
      </main>
    </div>
  );
}

export default SurveyPreview;
