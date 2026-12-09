
import React, { useState } from "react";

function QuestionBuilder() {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      title: "",
      type: "Multiple Choice",
      options: ["Option 1", "Option 2"],
      required: true,
    },
  ]);

  const questionTypes = [
    "Multiple Choice",
    "Checkbox",
    "Short Answer",
    "Long Answer",
    "Yes / No",
    "Rating Scale",
  ];

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        title: "",
        type: "Multiple Choice",
        options: ["Option 1", "Option 2"],
        required: true,
      },
    ]);
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(
      questions.map((question) =>
        question.id === id
          ? { ...question, [field]: value }
          : question
      )
    );
  };

  const updateOption = (questionId, optionIndex, value) => {
    setQuestions(
      questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: question.options.map((option, index) =>
                index === optionIndex ? value : option
              ),
            }
          : question
      )
    );
  };

  const addOption = (questionId) => {
    setQuestions(
      questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: [
                ...question.options,
                `Option ${question.options.length + 1}`,
              ],
            }
          : question
      )
    );
  };

  const removeOption = (questionId, optionIndex) => {
    setQuestions(
      questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: question.options.filter(
                (_, index) => index !== optionIndex
              ),
            }
          : question
      )
    );
  };

  const removeQuestion = (id) => {
    if (questions.length === 1) {
      alert("At least one question is required!");
      return;
    }

    setQuestions(questions.filter((question) => question.id !== id));
  };

  const handleSave = () => {
    const hasEmptyQuestion = questions.some(
      (question) => !question.title.trim()
    );

    if (hasEmptyQuestion) {
      alert("Please enter all question titles!");
      return;
    }

    const hasEmptyOption = questions.some(
      (question) =>
        ["Multiple Choice", "Checkbox"].includes(question.type) &&
        question.options.some((option) => !option.trim())
    );

    if (hasEmptyOption) {
      alert("Please fill in all answer options!");
      return;
    }

    alert("Questions saved successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5">
        <h1 className="text-2xl font-bold text-slate-800">
          Question Builder
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Create and customize questions for your survey.
        </p>
      </header>

      <main className="max-w-5xl mx-auto p-6 md:p-10">

        {/* Introduction */}
        <div className="mb-8">
          <span className="text-sm font-semibold text-blue-600">
            SURVEY QUESTIONS BUILD 
          </span>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Build Your Questions
          </h2>

          <p className="text-slate-500 mt-2">
            Add questions, choose answer types and customize your survey.
          </p>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-7">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-slate-700">
              Total Questions
            </span>
            <span className="text-sm font-bold text-blue-600">
              {questions.length}
            </span>
          </div>

          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full w-full bg-blue-600 rounded-full"></div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">

          {questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Question Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
                <h3 className="font-bold text-slate-800">
                  Question {index + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeQuestion(question.id)}
                  className="text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-semibold transition"
                >
                  🗑 Remove
                </button>
              </div>

              <div className="p-6 space-y-5">

                {/* Question Title */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Question Title
                  </label>

                  <input
                    type="text"
                    value={question.title}
                    onChange={(e) =>
                      updateQuestion(question.id, "title", e.target.value)
                    }
                    placeholder="Enter your question here..."
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Question Type */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Answer Type
                  </label>

                  <select
                    value={question.type}
                    onChange={(e) =>
                      updateQuestion(question.id, "type", e.target.value)
                    }
                    className="w-full md:w-1/2 px-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {questionTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Options */}
                {["Multiple Choice", "Checkbox"].includes(question.type) && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Answer Options
                    </label>

                    <div className="space-y-3">
                      {question.options.map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className="flex items-center gap-3"
                        >
                          <span className="text-slate-400">
                            {question.type === "Checkbox" ? "☐" : "◯"}
                          </span>

                          <input
                            type="text"
                            value={option}
                            onChange={(e) =>
                              updateOption(
                                question.id,
                                optionIndex,
                                e.target.value
                              )
                            }
                            className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              removeOption(question.id, optionIndex)
                            }
                            className="text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => addOption(question.id)}
                      className="mt-4 text-blue-600 font-semibold text-sm hover:text-blue-800"
                    >
                      + Add Option
                    </button>
                  </div>
                )}

                {/* Short Answer Preview */}
                {question.type === "Short Answer" && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Answer Preview
                    </label>
                    <input
                      disabled
                      placeholder="Short answer text..."
                      className="w-full md:w-2/3 px-4 py-3 border border-slate-200 bg-slate-50 rounded-xl"
                    />
                  </div>
                )}

                {/* Long Answer Preview */}
                {question.type === "Long Answer" && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Answer Preview
                    </label>
                    <textarea
                      disabled
                      rows="3"
                      placeholder="Long answer text..."
                      className="w-full px-4 py-3 border border-slate-200 bg-slate-50 rounded-xl resize-none"
                    />
                  </div>
                )}

                {/* Yes / No Preview */}
                {question.type === "Yes / No" && (
                  <div className="flex gap-6 text-slate-500">
                    <span>◯ Yes</span>
                    <span>◯ No</span>
                  </div>
                )}

                {/* Rating Preview */}
                {question.type === "Rating Scale" && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Rating Preview
                    </label>
                    <div className="flex gap-3 flex-wrap">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <span
                          key={rating}
                          className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500"
                        >
                          {rating}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Required Toggle */}
                <label className="flex items-center gap-3 pt-4 border-t border-slate-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={question.required}
                    onChange={(e) =>
                      updateQuestion(question.id, "required", e.target.checked)
                    }
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span className="text-sm font-medium text-slate-600">
                    Required Question
                  </span>
                </label>

              </div>
            </div>
          ))}

        </div>

        {/* Add Question */}
        <button
          type="button"
          onClick={addQuestion}
          className="w-full mt-6 py-4 border-2 border-dashed border-blue-300 rounded-2xl text-blue-600 font-bold hover:bg-blue-50 transition"
        >
          + Add New Question
        </button>

        {/* Save Section */}
        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800">
              Your Questions
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              {questions.length} question(s) added to your survey.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 transition"
          >
            Save Questions →
          </button>
        </div>

      </main>
    </div>
  );
}

export default QuestionBuilder;
