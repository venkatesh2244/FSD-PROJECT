import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";

const BackgroundRemoval = () => {
  const navigate = useNavigate();

  // Course information
  const courseId = "background-removal";
  const courseName = "AI Background Removal App";
  const coursePrice = "₹999";
  const courseImage = "/images/aibg.png";
  const coursePath = "/courses/bgremove";
  const courseDescription = "Build an AI-powered background removal tool using modern APIs. Learn image processing, API integration, file handling, and create a professional image editing application.";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          {courseName}
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Create a powerful AI tool that removes backgrounds from images instantly. Master image processing, API integration, and build a professional photo editing application.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.8</p>
          <p className="text-gray-500">(290 ratings) • 110 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Emma Wilson</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              14 sections • 52 lectures • 22h total duration
            </p>

            <div className="space-y-6">
              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ React App Setup — 5 lectures • 1.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• React project initialization</li>
                  <li>• Component structure</li>
                  <li>• State management setup</li>
                  <li>• UI framework integration</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Image Upload & Processing — 7 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• File upload handling</li>
                  <li>• Image preview functionality</li>
                  <li>• Image validation and optimization</li>
                  <li>• Drag and drop interface</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ AI API Integration — 8 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Background removal API setup</li>
                  <li>• API authentication</li>
                  <li>• Image processing requests</li>
                  <li>• Error handling and retries</li>
                  <li>• API rate limiting</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Advanced Features — 8 lectures • 3.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Batch processing</li>
                  <li>• Image editing tools</li>
                  <li>• Background replacement</li>
                  <li>• Download and export options</li>
                  <li>• Image format conversion</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ User Interface & UX — 6 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Modern UI design</li>
                  <li>• Loading animations</li>
                  <li>• Progress indicators</li>
                  <li>• Before/after comparison</li>
                  <li>• Responsive design</li>
                </ul>
              </div>

              {/* SECTION 6 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Deployment & Optimization — 5 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Deploy to production</li>
                  <li>• Performance optimization</li>
                  <li>• Image compression</li>
                  <li>• Caching strategies</li>
                </ul>
              </div>
            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} Learn to build a professional AI-powered background removal application that rivals commercial tools. This course covers everything from basic image handling to advanced AI integration, creating a production-ready application that can process images instantly. Perfect for developers interested in AI applications and image processing.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
            <img src={courseImage} alt="Background Removal Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold flex items-center gap-2">
              ⚡ Hot Course!
            </p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="line-through text-gray-400">₹1,999</p>
            <p className="text-green-600 font-semibold">50% Off</p>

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

            {/* WHAT'S INCLUDED */}
            <h3 className="text-xl font-bold mt-6">What's in the course?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Complete application source code</li>
              <li>• AI API integration guide</li>
              <li>• Image processing techniques</li>
              <li>• Advanced features implementation</li>
              <li>• Deployment walkthrough</li>
              <li>• Lifetime access</li>
              <li>• Certificate on completion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackgroundRemoval;

