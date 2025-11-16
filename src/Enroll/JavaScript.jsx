import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Courses/Navbar";

const JavaScript = () => {
  const navigate = useNavigate();

  // Course information
  const courseId = "javascript";
  const courseName = "Complete JavaScript Mastery Course";
  const coursePrice = "₹799";
  const courseImage = "/images/js.png";
  const coursePath = "/javascript";
  const courseDescription = "Master JavaScript from fundamentals to advanced concepts. Learn ES6+, DOM manipulation, async programming, and build real-world projects.";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOP NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="pt-28 px-6 md:px-20 pb-20">
        
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          {courseName}
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn JavaScript from Zero to Hero — Basics, ES6+, DOM manipulation, async programming, and real projects.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.8</p>
          <p className="text-gray-500">(180 ratings) • 48 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Aisha Kapoor</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              18 sections • 65 lectures • 28h total duration
            </p>

            <div className="space-y-6">

              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ JavaScript Basics — 8 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Variables & Types</li>
                  <li>• Operators & Expressions</li>
                  <li>• Control Flow</li>
                  <li>• Basic DOM Interaction</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Functions & ES6 — 10 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Function Expressions & Arrow Functions</li>
                  <li>• Let/Const, Template Literals</li>
                  <li>• Destructuring, Spread/Rest</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Asynchronous JS — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Callbacks & Promises</li>
                  <li>• async / await</li>
                  <li>• Fetch & Axios</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ DOM & Events — 8 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Querying DOM</li>
                  <li>• Event Listeners</li>
                  <li>• Building Interactive UIs</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Projects & Deployment — 7 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• To-do App with LocalStorage</li>
                  <li>• API-driven App</li>
                  <li>• Deploy to GitHub Pages</li>
                </ul>
              </div>

            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} This course focuses on practical, project-based learning to help you
              become a confident frontend developer using vanilla JavaScript and modern patterns.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
            <img src="/images/js.png" alt="JavaScript Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold flex items-center gap-2">
              ⏳ Limited Time Offer!
            </p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="line-through text-gray-400">₹2,099</p>
            <p className="text-green-600 font-semibold">50% Off</p>

            <button
              onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            {/* WHAT’S INCLUDED */}
            <h3 className="text-xl font-bold mt-6">What’s in the course?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Full lifetime access</li>
              <li>• Real world projects</li>
              <li>• Quizzes + Assignments</li>
              <li>• Certificate on completion</li>
              <li>• Project source files</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JavaScript;