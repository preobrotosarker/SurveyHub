import { Link } from "react-router-dom";
function Login() {
  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!email || !password) {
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

    alert("Login form validation successful!");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center items-center text-center p-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white">

          <div className="text-7xl mb-8">📊</div>

          <h1 className="text-4xl font-extrabold mb-5">
            Welcome Back!
          </h1>

          <p className="text-blue-100 text-lg leading-8">
            Sign in to SurveyHub and manage your surveys,
            collect responses and discover valuable insights.
          </p>

          <div className="mt-10 border border-white/30 rounded-2xl px-6 py-4 bg-white/10">
            <p className="font-semibold">
              Create. Share. Analyze.
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12">

          <div className="mb-9">

            <h2 className="text-3xl font-extrabold text-gray-900">
              Survey<span className="text-blue-600">Hub</span>
            </h2>

            <p className="text-gray-500 mt-2">
              Welcome back! Please login to your account.
            </p>

          </div>

          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="mb-6">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
               type="email"
               name="email"
               placeholder="Enter your email"
               required
               className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"/>
            </div>

            {/* Password */}
            <div className="mb-5">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input 
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"/>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between mb-8">

              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                Remember me
              </label>

              <a href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-800">
                Forgot Password?
              </a>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              Sign In →
            </button>
          </form>

          <div className="text-center mt-8">

            <p className="text-gray-500 text-sm">
              Don't have an account?
              <Link to="/register"className="text-blue-600 font-bold hover:underline">
              Register Now
            </Link>
            </p>

          </div>

          <div className="mt-10 text-center">
            <a href="/" className="text-sm text-gray-500 hover:text-blue-600">
              ← Back to Home
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
