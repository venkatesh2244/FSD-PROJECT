import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";

const ML = () => {
  const navigate = useNavigate();

  // Course information
  const courseId = "ml";
  const courseName = "Machine Learning";
  const coursePrice = "₹1,349";
  const courseImage = "/images/ml.png";
  const coursePath = "/courses/ml";
  const courseDescription = "Master Machine Learning algorithms, data preprocessing, model evaluation, feature engineering, and deployment. Build real-world ML projects with Python and scikit-learn.";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          {courseName}
        </h1>

        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Hands-on Machine Learning: preprocessing, models, evaluation, feature engineering, and deployment.
        </p>

        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.8</p>
          <p className="text-gray-500">(410 ratings) • 180 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Rahul Verma</span>
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">18 sections • 70 lectures • 35h total duration</p>

            <div className="space-y-6">
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Data Preprocessing — 6 lectures • 2 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Cleaning & Imputation</li>
                  <li>• Scaling & Encoding</li>
                  <li>• Feature Selection</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Core ML Models — 10 lectures • 4 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Linear/Logistic Regression</li>
                  <li>• Decision Trees & Ensembles</li>
                  <li>• SVM & KNN</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Advanced Topics — 8 lectures • 4 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Gradient Boosting & XGBoost</li>
                  <li>• Model tuning & cross-validation</li>
                  <li>• Pipelines</li>
                </ul>
              </div>

              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">▸ Deployment & MLOps — 8 lectures • 3 hours</h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Model serialization</li>
                  <li>• Serving & simple CI/CD</li>
                  <li>• Monitoring basics</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} The course has practical notebooks in Python (scikit-learn) and emphasizes deployable models.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 border h-fit">
            <img src={courseImage} alt="ML Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold">🔥 Best Seller</p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="text-gray-400 line-through">₹2,499</p>
            <p className="text-green-600 font-semibold">46% Off</p>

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
              <li>• Notebooks & datasets</li>
              <li>• Model checkpoints</li>
              <li>• Assignments & quizzes</li>
              <li>• Lifetime access</li>
              <li>• Certificate on completion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ML;