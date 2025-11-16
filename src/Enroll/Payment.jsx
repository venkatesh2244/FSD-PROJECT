import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [paymentError, setPaymentError] = useState("");
  
  // Get course information from URL parameters
  const courseId = searchParams.get("courseId") || "unknown";
  const courseName = searchParams.get("courseName") || "Course";
  const coursePrice = searchParams.get("price") || "₹0";
  const courseImage = searchParams.get("image") || "/images/web.png";
  const coursePath = searchParams.get("path") || "/courses";
  const courseDescription = searchParams.get("description") || "Course description";

  const handlePayment = () => {
    // Validate payment method selection
    if (!selectedPaymentMethod) {
      setPaymentError("Please select a payment method to proceed");
      return;
    }
    
    // Clear any previous errors
    setPaymentError("");
    // Get logged-in user information
    const userData = JSON.parse(localStorage.getItem("user") || "null");
    const studentName = userData ? (userData.name || "Anonymous Student") : "Anonymous Student";
    const studentEmail = userData ? (userData.email || "") : "";
    
    // Extract numeric price (remove ₹ symbol)
    const numericPrice = parseFloat(coursePrice.replace(/[₹,]/g, "")) || 0;
    
    // Get existing enrolled courses from localStorage
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
    
    // Check if course is already enrolled
    const isAlreadyEnrolled = enrolledCourses.some(course => course.id === courseId);
    
    if (!isAlreadyEnrolled) {
      // Create course object with all required fields including student information
      const newCourse = {
        id: courseId,
        name: decodeURIComponent(courseName),
        image: decodeURIComponent(courseImage),
        path: decodeURIComponent(coursePath),
        description: decodeURIComponent(courseDescription),
        price: decodeURIComponent(coursePrice),
        priceNumeric: numericPrice, // Store numeric price for calculations
        enrolledDate: new Date().toISOString(),
        studentName: studentName, // Store student name from login
        studentEmail: studentEmail, // Store student email from login
        userId: userData ? userData.email : null // Store user identifier
      };
      
      // Add new course to enrolled courses
      enrolledCourses.push(newCourse);
      
      // Save updated enrolled courses to localStorage
      localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
      
      // Initialize course progress with subtopics structure
      // Default structure - will be properly initialized when user visits learning page
      localStorage.setItem(`courseProgress_${courseId}`, JSON.stringify({
        completedSubtopics: [],
        totalSubtopics: 0,
        completedSections: [],
        totalSections: 0
      }));
    }
    
    // ⭐ POPUP FIRST
    alert(`🎉 You have successfully enrolled in: ${decodeURIComponent(courseName)}!`);

    // ⭐ THEN GO TO HOME PAGE
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-5">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-md w-full">

        <h1 className="text-3xl font-bold text-center mb-6">Payment</h1>

        {/* Course Information */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
          <p className="text-sm text-gray-600 mb-1">Course:</p>
          <p className="text-lg font-semibold text-gray-900">{decodeURIComponent(courseName)}</p>
          <p className="text-xs text-gray-500 mt-1">ID: {courseId}</p>
        </div>

        <h2 className="text-xl font-semibold">Course Amount</h2>
        <p className="text-3xl font-bold text-blue-600 mb-6">{decodeURIComponent(coursePrice)}</p>
        
        {/* Course Image Preview */}
        {courseImage && (
          <div className="mb-6">
            <img 
              src={decodeURIComponent(courseImage)} 
              alt={decodeURIComponent(courseName)} 
              className="w-full h-32 object-cover rounded-lg"
            />
          </div>
        )}

        {/* PAYMENT OPTIONS */}
        <h2 className="text-lg font-semibold mb-2">Select Payment Method</h2>

        <div className="space-y-3 text-gray-700">

          <label 
            className={`flex items-center gap-3 border p-3 rounded-lg cursor-pointer transition-all ${
              selectedPaymentMethod === "card" 
                ? "border-blue-600 bg-blue-50 shadow-md" 
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <input 
              type="radio" 
              name="pay" 
              value="card"
              checked={selectedPaymentMethod === "card"}
              onChange={(e) => {
                setSelectedPaymentMethod(e.target.value);
                setPaymentError("");
              }}
            />
            💳 Card Payment
          </label>

          <label 
            className={`flex items-center gap-3 border p-3 rounded-lg cursor-pointer transition-all ${
              selectedPaymentMethod === "upi" 
                ? "border-blue-600 bg-blue-50 shadow-md" 
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <input 
              type="radio" 
              name="pay" 
              value="upi"
              checked={selectedPaymentMethod === "upi"}
              onChange={(e) => {
                setSelectedPaymentMethod(e.target.value);
                setPaymentError("");
              }}
            />
            📱 PhonePe / Google Pay / UPI
          </label>

          <label 
            className={`flex items-center gap-3 border p-3 rounded-lg cursor-pointer transition-all ${
              selectedPaymentMethod === "netbanking" 
                ? "border-blue-600 bg-blue-50 shadow-md" 
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <input 
              type="radio" 
              name="pay" 
              value="netbanking"
              checked={selectedPaymentMethod === "netbanking"}
              onChange={(e) => {
                setSelectedPaymentMethod(e.target.value);
                setPaymentError("");
              }}
            />
            🏦 Net Banking
          </label>

        </div>

        {/* Error Message */}
        {paymentError && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600 flex items-center gap-2">
              <span>⚠️</span> {paymentError}
            </p>
          </div>
        )}

        {/* PAY NOW BUTTON */}
        <button
          onClick={handlePayment}
          disabled={!selectedPaymentMethod}
          className={`w-full mt-6 py-3 rounded-lg font-semibold transition ${
            selectedPaymentMethod
              ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {selectedPaymentMethod ? "Proceed to Pay" : "Please Select Payment Method"}
        </button>
      </div>
    </div>
  );
};

export default Payment;