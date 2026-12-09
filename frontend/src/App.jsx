import { Routes, Route, Link } from "react-router-dom";
import ClientDashboard from "./pages/client/ClientDashboard";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminDashboard from "./pages/admin/AdminDashboard";
import SurveyCreation from "./pages/client/SurveyCreation";
import SurveyTypeSelection from "./pages/client/SurveyTypeSelection";
import QuestionBuilder from "./pages/client/QuestionBuilder";
import SurveyPreview from "./pages/client/SurveyPreview";
import MySurveys from "./pages/client/MySurveys";
import SurveyResponses from "./pages/client/SurveyResponses";
import AnalyticsReports from "./pages/client/AnalyticsReports";
function HomePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-10 py-5 shadow-sm">

        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-teal-500">
        𝙎𝙪𝙧𝙫𝙚𝙮𝙃𝙪𝙗
        </h1>

        <div className="flex items-center gap-8 text-gray-700">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Surveys</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>

        <div className="flex gap-3">
          <Link to="/login"
            className="px-5 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition">
            Login
          </Link>
          <Link to="/register" className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
           Register
         </Link>
       </div>
      </nav> 
{/* Hero Section */}
<section className="min-h-[600px] flex items-center justify-center bg-blue-50 px-10">

  <div className="max-w-3xl text-center">

    <p className="text-blue-600 font-semibold mb-4">
      WELCOME TO SURVEYHUB
    </p>

    <h2 className="text-5xl font-bold text-gray-900 leading-tight">
      Create, Share and Analyze
      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-teal-500">
        Surveys Easily.
      </span>
    </h2>

    <p className="text-gray-600 text-lg mt-6 leading-8">
      Build powerful surveys, collect valuable responses
      and understand your data with simple and smart analytics.
    </p>

    <div className="flex justify-center gap-4 mt-8">

      <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
        Get Started
      </button>

      <button className="border border-gray-400 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-white">
        Explore Surveys
      </button>

    </div>

  </div>

</section>
{/* Features Section */}
<section className="relative overflow-hidden py-24 px-6 bg-gradient-to-br from-blue-50 via-white to-indigo-100">

  {/* Background Glow */}
  <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-400/20 rounded-full blur-3xl"></div>

  <div className="relative max-w-7xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-20">

      <span className="inline-flex items-center gap-2 bg-blue-100/70 text-blue-700 px-7 py-3 rounded-full font-bold text-sm tracking-wider border border-blue-200">
        ✦ OUR FEATURES
      </span>

      <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mt-7">
        Everything You Need to
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-teal-500 mt-2">
          Create Surveys
        </span>
      </h2>

      <p className="text-gray-600 text-lg md:text-xl mt-6 max-w-2xl mx-auto">
        Powerful tools to create, manage and analyze your surveys.
      </p>

      <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 via-violet-500 to-teal-500 rounded-full mx-auto mt-8"></div>

    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

      {/* Card 1 */}
      <div className="group relative bg-transparent rounded-3xl p-7 border border-blue-400/50 hover:border-blue-500 shadow-[0_8px_30px_rgba(37,99,235,0.06)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.18)] hover:-translate-y-3 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-500"></div>

        <div className="absolute -top-12 -right-12 w-36 h-36 bg-blue-400/10 rounded-full blur-2xl group-hover:bg-blue-400/25 transition-all"></div>

        <div className="relative flex justify-between items-center">
          <span className="text-sm font-extrabold tracking-widest text-blue-600">01 / CREATE</span>
          <span className="text-3xl">✦</span>
        </div>

        <div className="relative mt-9 mb-7 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-5xl shadow-lg shadow-blue-500/25 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          📝
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
          Create Surveys
        </h3>

        <p className="text-gray-600 leading-7 min-h-20">
          Create professional surveys with multiple question types and an easy question builder.
        </p>

        <div className="mt-7">
          <span className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-full font-semibold shadow-md shadow-blue-500/20 group-hover:shadow-blue-500/40 group-hover:gap-5 transition-all duration-300">
            Learn More <span>→</span>
          </span>
        </div>

      </div>

      {/* Card 2 */}
      <div className="group relative bg-transparent rounded-3xl p-7 border border-violet-400/50 hover:border-violet-500 shadow-[0_8px_30px_rgba(124,58,237,0.06)] hover:shadow-[0_15px_40px_rgba(124,58,237,0.18)] hover:-translate-y-3 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>

        <div className="absolute -top-12 -right-12 w-36 h-36 bg-violet-400/10 rounded-full blur-2xl group-hover:bg-violet-400/25 transition-all"></div>

        <div className="relative flex justify-between items-center">
          <span className="text-sm font-extrabold tracking-widest text-violet-600">02 / CONNECT</span>
          <span className="text-3xl">✦</span>
        </div>

        <div className="relative mt-9 mb-7 w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-5xl shadow-lg shadow-violet-500/25 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          👥
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
          Collect Responses
        </h3>

        <p className="text-gray-600 leading-7 min-h-20">
          Share your surveys with your target audience and collect valuable feedback.
        </p>

        <div className="mt-7">
          <span className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-6 py-3 rounded-full font-semibold shadow-md shadow-violet-500/20 group-hover:shadow-violet-500/40 group-hover:gap-5 transition-all duration-300">
            Learn More <span>→</span>
          </span>
        </div>

      </div>

      {/* Card 3 */}
      <div className="group relative bg-transparent rounded-3xl p-7 border border-teal-400/50 hover:border-teal-500 shadow-[0_8px_30px_rgba(13,148,136,0.06)] hover:shadow-[0_15px_40px_rgba(13,148,136,0.18)] hover:-translate-y-3 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-500"></div>

        <div className="absolute -top-12 -right-12 w-36 h-36 bg-teal-400/10 rounded-full blur-2xl group-hover:bg-teal-400/25 transition-all"></div>

        <div className="relative flex justify-between items-center">
          <span className="text-sm font-extrabold tracking-widest text-teal-600">03 / INSIGHTS</span>
          <span className="text-3xl">✦</span>
        </div>

        <div className="relative mt-9 mb-7 w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-5xl shadow-lg shadow-teal-500/25 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          📊
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
          Smart Analytics
        </h3>

        <p className="text-gray-600 leading-7 min-h-20">
          Understand survey results through charts, statistics and detailed insights.
        </p>

        <div className="mt-7">
          <span className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold shadow-md shadow-teal-500/20 group-hover:shadow-teal-500/40 group-hover:gap-5 transition-all duration-300">
            Learn More <span>→</span>
          </span>
        </div>

      </div>

      {/* Card 4 */}
      <div className="group relative bg-transparent rounded-3xl p-7 border border-amber-400/50 hover:border-amber-500 shadow-[0_8px_30px_rgba(217,119,6,0.06)] hover:shadow-[0_15px_40px_rgba(217,119,6,0.18)] hover:-translate-y-3 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>

        <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-400/10 rounded-full blur-2xl group-hover:bg-amber-400/25 transition-all"></div>

        <div className="relative flex justify-between items-center">
          <span className="text-sm font-extrabold tracking-widest text-amber-600">04 / EXPORT</span>
          <span className="text-3xl">✦</span>
        </div>

        <div className="relative mt-9 mb-7 w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-5xl shadow-lg shadow-orange-500/25 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          📁
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
          Generate Reports
        </h3>

        <p className="text-gray-600 leading-7 min-h-20">
          Generate and export professional reports in PDF, CSV and Excel formats.
        </p>

        <div className="mt-7">
          <span className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-full font-semibold shadow-md shadow-orange-500/20 group-hover:shadow-orange-500/40 group-hover:gap-5 transition-all duration-300">
            Learn More <span>→</span>
          </span>
        </div>

      </div>

    </div>

    {/* Bottom Message */}
    <div className="mt-20 text-center">
      <span className="inline-flex items-center gap-3 bg-white/40 border border-blue-200/60 backdrop-blur-md shadow-lg rounded-full px-8 py-4 text-gray-800 font-semibold">
        🚀 Simplify Surveys. Unlock Insights.
      </span>
    </div>

  </div>
</section>


      {/* How It Works Section */}
      
{/* How It Works Section */}
<section className="relative overflow-hidden py-24 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-100">

  {/* Background Decorations */}
  <div className="absolute -top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"></div>

  <div className="relative max-w-7xl mx-auto">

    {/* Section Heading */}
    <div className="text-center mb-20">

      <span className="inline-flex items-center gap-2 bg-blue-100/70 backdrop-blur-md text-blue-700 px-6 py-3 rounded-full text-sm font-bold tracking-wider border border-blue-200/60">
        ✦ HOW IT WORKS
      </span>

      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-7">
        How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-teal-500">Works</span>
      </h2>

      <p className="text-gray-600 text-lg mt-5">
        Create and analyze surveys in three simple steps.
      </p>

      <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 via-violet-500 to-teal-500 rounded-full mx-auto mt-7"></div>

    </div>

    {/* Steps Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-9">

      {/* Step 1 */}
      <div className="group relative bg-white/25 backdrop-blur-xl rounded-3xl p-9 pt-12 text-center border border-blue-300/40 shadow-lg shadow-blue-500/5 hover:shadow-blue-500/20 hover:-translate-y-4 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-500"></div>

        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl group-hover:bg-blue-400/35 transition"></div>

        <div className="relative w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center text-2xl font-extrabold shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          01
        </div>

        <div className="relative mt-8 text-6xl group-hover:scale-110 transition duration-500">
          📝
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mt-6 mb-4">
          Create
        </h3>

        <p className="text-gray-600 leading-7">
          Build your survey with easy drag-and-drop tools and multiple question types.
        </p>

        <div className="mt-7 inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all duration-300">
          Step One <span>→</span>
        </div>

      </div>

      {/* Step 2 */}
      <div className="group relative bg-white/25 backdrop-blur-xl rounded-3xl p-9 pt-12 text-center border border-violet-300/40 shadow-lg shadow-violet-500/5 hover:shadow-violet-500/20 hover:-translate-y-4 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>

        <div className="absolute -top-10 -right-10 w-32 h-32 bg-violet-400/20 rounded-full blur-2xl group-hover:bg-violet-400/35 transition"></div>

        <div className="relative w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white flex items-center justify-center text-2xl font-extrabold shadow-lg shadow-violet-500/30 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          02
        </div>

        <div className="relative mt-8 text-6xl group-hover:scale-110 transition duration-500">
          📤
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mt-6 mb-4">
          Share
        </h3>

        <p className="text-gray-600 leading-7">
          Share your survey with your audience and collect valuable responses.
        </p>

        <div className="mt-7 inline-flex items-center gap-2 text-violet-600 font-bold group-hover:gap-4 transition-all duration-300">
          Step Two <span>→</span>
        </div>

      </div>

      {/* Step 3 */}
      <div className="group relative bg-white/25 backdrop-blur-xl rounded-3xl p-9 pt-12 text-center border border-teal-300/40 shadow-lg shadow-teal-500/5 hover:shadow-teal-500/20 hover:-translate-y-4 transition-all duration-500 overflow-hidden">

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-500"></div>

        <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl group-hover:bg-teal-400/35 transition"></div>

        <div className="relative w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 text-white flex items-center justify-center text-2xl font-extrabold shadow-lg shadow-teal-500/30 group-hover:scale-110 group-hover:rotate-6 transition duration-500">
          03
        </div>

        <div className="relative mt-8 text-6xl group-hover:scale-110 transition duration-500">
          📊
        </div>

        <h3 className="text-2xl font-extrabold text-gray-900 mt-6 mb-4">
          Analyze
        </h3>

        <p className="text-gray-600 leading-7">
          Get detailed insights through charts, statistics and survey reports.
        </p>

        <div className="mt-7 inline-flex items-center gap-2 text-teal-600 font-bold group-hover:gap-4 transition-all duration-300">
          Step Three <span>→</span>
        </div>

      </div>

    </div>

  </div>
</section>



      {/* Stylish Footer Section */}
      <footer className="relative overflow-hidden bg-[#07152F] text-white pt-20">

        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6">

          {/* Newsletter */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 mb-20 shadow-2xl">

            <div className="flex flex-col md:flex-row items-center justify-between gap-8">

              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold">
                  Stay Updated with SurveyHub!
                </h2>

                <p className="text-blue-100 mt-3">
                  Get the latest updates, tips and survey insights.
                </p>
              </div>

              <form
                className="flex flex-col sm:flex-row gap-3 w-full md:w-auto"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for subscribing!");
                }}
              >

                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="px-5 py-4 rounded-xl text-gray-900 outline-none w-full sm:w-72"
                />

                <button
                  type="submit"
                  className="bg-[#07152F] text-white px-7 py-4 rounded-xl font-bold hover:bg-slate-900 transition"
                >
                  Subscribe →
                </button>

              </form>

            </div>

          </div>

          {/* Footer Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

            {/* Brand */}
            <div>

              <h2 className="text-3xl font-extrabold">
                Survey<span className="text-blue-400">Hub</span>
              </h2>

              <p className="text-gray-400 mt-6 leading-7">
                Create, share and analyze surveys easily.
                Empowering better decisions through valuable
                feedback and smart analytics.
              </p>

              {/* Social Links */}
              <div className="flex gap-3 mt-7">

                <a href="https://facebook.com" target="_blank" rel="noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-blue-600 transition">
                  f
                </a>

                <a href="https://instagram.com" target="_blank" rel="noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-pink-600 transition">
                  ◎
                </a>

                <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-blue-500 transition">
                  in
                </a>

              </div>

            </div>

            {/* Quick Links */}
            <div>

              <h3 className="text-xl font-bold mb-7">
                Quick Links
              </h3>

              <ul className="space-y-4 text-gray-400">

                <li><a href="#" className="hover:text-blue-400 transition">Home</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Available Surveys</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Login / Register</a></li>

              </ul>

            </div>

            {/* Services */}
            <div>

              <h3 className="text-xl font-bold mb-7">
                Our Services
              </h3>

              <ul className="space-y-4 text-gray-400">

                <li><a href="#" className="hover:text-blue-400 transition">Survey Creation</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Question Builder</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Response Collection</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Smart Analytics</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Report Generation</a></li>

              </ul>

            </div>

            {/* Support */}
            <div>

              <h3 className="text-xl font-bold mb-7">
                Support
              </h3>

              <ul className="space-y-4 text-gray-400">

                <li><a href="#" className="hover:text-blue-400 transition">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">FAQs</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Terms & Conditions</a></li>

              </ul>

              <div className="mt-7 text-gray-400">
                <p className="text-sm">Email Us</p>
                <p className="text-blue-400 mt-1">
                  support@surveyhub.com
                </p>
              </div>

            </div>

          </div>

          {/* Bottom Footer */}
          <div className="border-t border-white/10 py-7 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400 text-sm text-center">
              © {new Date().getFullYear()} SurveyHub. All Rights Reserved.
            </p>

            <p className="text-gray-400 text-sm">
              Designed with ❤️ for Better Surveys.
            </p>

          </div>

        </div>

      </footer>

      
    </div>
  );
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/client/dashboard" element={<ClientDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/client/create-survey" element={<SurveyCreation />} />
      <Route path="/client/survey-type" element={<SurveyTypeSelection />} />
      <Route path="/client/question-builder" element={<QuestionBuilder />} />
      <Route path="/client/survey-preview" element={<SurveyPreview />} />
      <Route path="/client/my-surveys" element={<MySurveys />} />
      <Route path="/client/survey-responses" element={<SurveyResponses />} />
      <Route path="/client/analytics-reports" element={<AnalyticsReports />} />
    </Routes>
  );
}
export default App;