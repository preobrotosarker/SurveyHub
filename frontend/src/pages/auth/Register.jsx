
import React from "react";

function Register() {
  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const accountType = form.accountType.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (!fullName || !email || !accountType || !password || !confirmPassword) {
      alert("Please fill in all fields!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration form validation successful!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center items-center text-center p-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white">

          <div className="text-7xl mb-8">🚀</div>

          <h1 className="text-4xl font-extrabold mb-5">
            Join SurveyHub!
          </h1>

          <p className="text-blue-100 text-lg leading-8">
            Create your account and start creating surveys,
            collecting responses and discovering valuable insights.
          </p>

          <div className="mt-10 border border-white/30 rounded-2xl px-6 py-4 bg-white/10">
            <p className="font-semibold">
              Create. Share. Analyze.
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12">

          <div className="mb-7">

            <h2 className="text-3xl font-extrabold text-gray-900">
              Survey<span className="text-blue-600">Hub</span>
            </h2>

            <p className="text-gray-500 mt-2">
              Create your account to get started.
            </p>

          </div>

          <form onSubmit={handleRegister}>

            {/* Full Name */}
            <div className="mb-5">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                required
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              />

            </div>

            {/* Email */}
            <div className="mb-5">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              />

            </div>

            {/* Account Type */}
            <div className="mb-5">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Account Type
              </label>

              <select
                name="accountType"
                required
                defaultValue=""
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              >
                <option value="" disabled>Select account type</option>
                <option value="client">Client</option>
                <option value="respondent">Respondent</option>
              </select>

            </div>

            {/* Password */}
            <div className="mb-5">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                required
                minLength={6}
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              />

            </div>

            {/* Confirm Password */}
            <div className="mb-6">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                required
                minLength={6}
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              />

            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              Create Account →
            </button>

          </form>

          <div className="text-center mt-7">

            <p className="text-gray-500 text-sm">
              Already have an account?
              <a href="/login" className="text-blue-600 font-bold ml-1 hover:underline">
                Sign In
              </a>
            </p>

          </div>

          <div className="mt-7 text-center">
            <a href="/" className="text-sm text-gray-500 hover:text-blue-600">
              ← Back to Home
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
