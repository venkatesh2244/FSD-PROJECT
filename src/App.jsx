import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Enrolments from "./pages/Enrolments.jsx";
import CourseLearning from "./pages/CourseLearning.jsx";
import CoursesPage from "./Courses/Courses.jsx";
import Home from "./home/home.jsx";
import AddCourse from "./home/courses.jsx";

import TextToImage from "./Enroll/TextToImage.jsx";
import WebDevelopment from "./Enroll/WebDevelopment.jsx";
import Python from "./Enroll/Python.jsx";   
import ReactCourse from "./Enroll/React.jsx";
import NodeCourse from "./Enroll/NodeCourse.jsx";
import UIUXCourse from "./Enroll/UIUXCourse.jsx";
import Payment from "./Enroll/Payment.jsx";
import CourseDetail from "./Enroll/CourseDetail.jsx";
import JavaScript from "./Enroll/JavaScript.jsx";
import Backend from "./Enroll/Backend.jsx";
import AI from "./Enroll/Ai.jsx";
import ML from "./Enroll/Ml.jsx";
import TextToImageSaaS from "./Enroll/TextToImageSaaS.jsx";
import ECommerce from "./Enroll/ECommerce.jsx";
import BackgroundRemoval from "./Enroll/BackgroundRemoval.jsx";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/add-course" element={<AddCourse />} />
        
        {/* Profile Dropdown Navigation Routes */}
        <Route path="/enrolments" element={<Enrolments />} />
        <Route path="/learn/:courseId" element={<CourseLearning />} />
        <Route path="/educator-dashboard" element={<AddCourse />} />

        {/* ENROLL COURSE PAGES */}
        <Route path="/texttoimage" element={<TextToImage />} />
        <Route path="/webdevelopment" element={<WebDevelopment />} />
        <Route path="/python" element={<Python />} />
        <Route path="/react" element={<ReactCourse />} />
        <Route path="/node" element={<NodeCourse />} /> 
        <Route path="/uiux" element={<UIUXCourse />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />
        <Route path="/javascript" element={<JavaScript />} />
        <Route path="/backend" element={<Backend />} />
        <Route path="/courses/ai" element={<AI />} />
        <Route path="/courses/ml" element={<ML />} />
        <Route path="/courses/saas-text" element={<TextToImageSaaS />} />
        <Route path="/courses/ecommerce" element={<ECommerce />} />
        <Route path="/courses/bgremove" element={<BackgroundRemoval />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;