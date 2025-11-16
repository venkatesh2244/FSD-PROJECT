import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";

const AI = () => {
  const navigate = useNavigate();

  // Course information
  const courseId = "ai";
  const courseName = "Artificial Intelligence (AI)";
  const coursePrice = "₹1,149";
  const courseImage = "/images/ai.png";
  const coursePath = "/courses/ai";
  const courseDescription = "Master Artificial Intelligence from fundamentals to advanced concepts. Learn neural networks, search algorithms, knowledge representation, and build intelligent systems.";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          {courseName}
        </h1>

        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn core AI techniques — neural networks, search, planning, knowledge representation, and practical projects.
        </p>

        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.7</p>
          <p className="text-gray-500">(320 ratings) • 120 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Dr. Ananya Singh</span>
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">16 sections • 60 lectures • 30h total duration</p>

            <div className="space-y-6">
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Foundations of AI — 6 lectures • 2 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• History & AI paradigms</li>
                  <li>• Problem solving & search</li>
                  <li>• Logic & knowledge representation</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Machine Learning Basics — 8 lectures • 3 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Supervised vs Unsupervised</li>
                  <li>• Regression & Classification</li>
                  <li>• Evaluation metrics</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Neural Networks — 10 lectures • 5 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Perceptrons & backpropagation</li>
                  <li>• Modern architectures overview</li>
                  <li>• Hands-on practice with frameworks</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ AI Applications & Ethics — 6 lectures • 2 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Planning, agents & RL intro</li>
                  <li>• Ethical considerations</li>
                  <li>• Deployment case studies</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} Project-based — build intelligent agents, simple neural nets, and demo applications.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 border h-fit">
            <img src={courseImage} alt="AI Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold">🔥 Early Bird Offer</p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="text-gray-400 line-through">₹2,299</p>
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

            <h3 className="text-xl font-bold mt-6">What’s included?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Theory + Projects</li>
              <li>• Notebooks & Datasets</li>
              <li>• Quizzes & Assignments</li>
              <li>• Lifetime Access</li>
              <li>• Certificate of Completion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AI;