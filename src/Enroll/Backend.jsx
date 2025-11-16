// /src/Enroll/Backend.jsx
import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";

const Backend = () => {
  const navigate = useNavigate();

  // Course metadata
  const courseId = "backend";
  const courseName = "Backend Development Mastery";
  const coursePrice = "₹1,049";
  const courseImage = "/images/backend.png";
  const coursePath = "/backend";
  const courseDescription =
    "Master backend development with Node.js, Express, databases (MongoDB/Postgres), authentication, testing, and deployment.";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Backend Development Mastery
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Build production-ready backend services: APIs, authentication, databases, testing, and deploy to the cloud.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.7</p>
          <p className="text-gray-500">(220 ratings) • 65 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Priya Rao</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">18 sections • 60 lectures • 30h total duration</p>

            <div className="space-y-6">
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Backend Fundamentals — 6 lectures • 1.5 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• HTTP, REST and APIs</li>
                  <li>• Server architecture</li>
                  <li>• Request/response lifecycle</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Node.js & Express — 10 lectures • 3 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Building routes & middleware</li>
                  <li>• Error handling & logging</li>
                  <li>• Structuring projects</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Databases — 10 lectures • 4 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• MongoDB & Mongoose</li>
                  <li>• Relational DBs & Sequelize/TypeORM</li>
                  <li>• Data modelling & indexing</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Auth & Security — 8 lectures • 3 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• JWT & Sessions</li>
                  <li>• Password hashing & validation</li>
                  <li>• Rate limiting & CORS</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Testing & Deployment — 8 lectures • 3.5 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Unit & integration tests (Jest/Supertest)</li>
                  <li>• CI/CD basics</li>
                  <li>• Deploying to Heroku / Render / Vercel / AWS</li>
                </ul>
              </div>
            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} The course is project-focused — you will build real REST and GraphQL APIs,
              secure them, test, and deploy. Suitable for beginners and intermediate devs who want to work as backend engineers.
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 border h-fit">
            <img src={courseImage} alt="Backend Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold">🔥 Limited Offer</p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="text-gray-400 line-through">₹1,999</p>
            <p className="text-green-600 font-semibold">48% Off</p>

            <button
              onClick={() =>
                navigate(
                  `/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`
                )
              }
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            <h3 className="text-xl font-bold mt-6">What’s included?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Real Backend Projects</li>
              <li>• Source Code & Postman Collections</li>
              <li>• Quizzes & Assignments</li>
              <li>• Lifetime Access</li>
              <li>• Certificate on Completion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Backend;