import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";

const ECommerce = () => {
  const navigate = useNavigate();

  // Course information
  const courseId = "ecommerce";
  const courseName = "E-Commerce Full App";
  const coursePrice = "₹1,149";
  const courseImage = "/images/ecomer.png";
  const coursePath = "/courses/ecommerce";
  const courseDescription = "Build a complete e-commerce application from scratch. Learn to create product listings, shopping cart, checkout process, payment integration, order management, and admin dashboard.";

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
          Master full-stack e-commerce development. Build a complete online store with shopping cart, secure checkout, payment processing, order tracking, and admin panel.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.7</p>
          <p className="text-gray-500">(320 ratings) • 125 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">David Chen</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              22 sections • 75 lectures • 35h total duration
            </p>

            <div className="space-y-6">
              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Project Setup & Architecture — 5 lectures • 1.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• React + Node.js setup</li>
                  <li>• Database design (MongoDB/PostgreSQL)</li>
                  <li>• Project structure and folder organization</li>
                  <li>• Environment configuration</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Product Management — 8 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Product catalog and listings</li>
                  <li>• Category management</li>
                  <li>• Search and filtering</li>
                  <li>• Product detail pages</li>
                  <li>• Image upload and optimization</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Shopping Cart & Checkout — 10 lectures • 4 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Add to cart functionality</li>
                  <li>• Cart state management</li>
                  <li>• Quantity updates and removal</li>
                  <li>• Checkout process flow</li>
                  <li>• Shipping address management</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Payment Integration — 8 lectures • 3.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Stripe payment gateway</li>
                  <li>• Payment processing</li>
                  <li>• Order confirmation</li>
                  <li>• Invoice generation</li>
                  <li>• Payment security best practices</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ User Authentication & Orders — 8 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• User registration and login</li>
                  <li>• JWT authentication</li>
                  <li>• Order history and tracking</li>
                  <li>• User profile management</li>
                </ul>
              </div>

              {/* SECTION 6 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Admin Dashboard — 8 lectures • 3.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Admin authentication</li>
                  <li>• Product management interface</li>
                  <li>• Order management system</li>
                  <li>• Sales analytics and reports</li>
                </ul>
              </div>

              {/* SECTION 7 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Deployment & Optimization — 6 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Deploy frontend and backend</li>
                  <li>• Database hosting</li>
                  <li>• Performance optimization</li>
                  <li>• SEO and marketing basics</li>
                </ul>
              </div>
            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {courseDescription} This comprehensive course covers everything you need to build a production-ready e-commerce platform. You'll learn modern web development practices, secure payment processing, order management, and create both customer-facing and admin interfaces. By the end, you'll have a fully functional online store ready to launch.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
            <img src={courseImage} alt="E-Commerce Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold flex items-center gap-2">
              🔥 Best Seller!
            </p>

            <p className="text-3xl font-bold mt-2">{coursePrice}</p>
            <p className="line-through text-gray-400">₹2,299</p>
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
              <li>• Complete e-commerce application</li>
              <li>• Shopping cart & checkout</li>
              <li>• Payment integration</li>
              <li>• Admin dashboard</li>
              <li>• Source code & resources</li>
              <li>• Lifetime access</li>
              <li>• Certificate on completion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ECommerce;

