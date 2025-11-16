import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";

const TextToImageSaaS = () => {
  const navigate = useNavigate();

  // Course information
  const courseId = "text-to-image-saas";
  const courseName = "Text to Image SaaS App";
  const coursePrice = "₹899";
  const courseImage = "/images/sasa.png";
  const coursePath = "/courses/saas-text";
  const courseDescription = "Build a complete AI-powered text-to-image SaaS application using React and modern APIs. Learn to integrate AI services, handle payments, manage user subscriptions, and deploy your SaaS product.";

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
          Build a production-ready SaaS application that converts text prompts into stunning AI-generated images. Master React, API integration, payment processing, and deployment.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.9</p>
          <p className="text-gray-500">(280 ratings) • 95 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Sarah Johnson</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              16 sections • 58 lectures • 25h total duration
            </p>

            <div className="space-y-6">
              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ React Fundamentals & Setup — 6 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• React hooks and state management</li>
                  <li>• Component architecture</li>
                  <li>• Routing and navigation</li>
                  <li>• Project setup and structure</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ AI API Integration — 8 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Integrating OpenAI DALL-E or Stable Diffusion</li>
                  <li>• API authentication and keys</li>
                  <li>• Handling API responses and errors</li>
                  <li>• Image generation and optimization</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ User Interface & UX — 8 lectures • 3.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Modern UI design with Tailwind CSS</li>
                  <li>• Image gallery and preview</li>
                  <li>• Loading states and animations</li>
                  <li>• Responsive design patterns</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Payment & Subscription — 6 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Stripe integration for payments</li>
                  <li>• Subscription management</li>
                  <li>• User authentication</li>
                  <li>• Usage limits and quotas</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Deployment & Production — 6 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Deploy to Vercel/Netlify</li>
                  <li>• Environment variables setup</li>
                  <li>• Performance optimization</li>
                  <li>• Monitoring and analytics</li>
                </ul>
              </div>
            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} This comprehensive course takes you through building a complete SaaS product from scratch. You'll learn modern React patterns, integrate cutting-edge AI APIs, implement payment processing, and deploy your application to production. Perfect for developers looking to build and monetize AI-powered applications.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
            <img src={courseImage} alt="Text to Image SaaS Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold flex items-center gap-2">
              ⏳ Limited Time Offer!
            </p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="line-through text-gray-400">₹1,799</p>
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
              <li>• Complete source code</li>
              <li>• Real-world SaaS project</li>
              <li>• Payment integration guide</li>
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

export default TextToImageSaaS;

