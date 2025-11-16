import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import AdminDash from "./Pages/admin/Admindash";
import ManagePatient from "./Pages/admin/ManagePatient";
import ManageDoctor from "./Pages/admin/ManageDoctor";
import ViewSymptoms from "./Pages/admin/ViewSymptoms";
import Home from "./Pages/patient/Home";
import Symptoms from "./Pages/patient/Symptoms";
import About from "./Pages/patient/About";
import Doctor from "./Pages/patient/Doctor";
import ViewSymptom from "./Pages/patient/ViewSymptom";
import DoctorDash from "./Pages/doctor/DoctorDash";
import ViewSymptomDoctor from "./Pages/doctor/ViewSymptomDoctor";
import ForgotPassword from "./Pages/ForgotPassword";
import DoctorHome from "./Pages/doctor/DoctorHome";
import DoctorAbout from "./Pages/doctor/DoctorAbout";
import ViewDoctor from "./Pages/doctor/ViewDoctor";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/adminDash" element={<AdminDash />} />
        <Route path="/Managepatient" element={<ManagePatient />} />
        <Route path="/Managedoctor" element={<ManageDoctor />} />
        <Route path="/ViewSymptoms" element={<ViewSymptoms />} />
        <Route path="/home" element={<Home />} />
        <Route path="/symptoms" element={<Symptoms />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/viewsymptom" element={<ViewSymptom />} />
        <Route path="/doctordash" element={<DoctorDash />} />
        <Route path="/viewsymptomdoctor" element={<ViewSymptomDoctor />} />
        <Route path="/doctorhome" element={<DoctorHome />} />
        <Route path="/doctorabout" element={<DoctorAbout />} />
        <Route path="/viewdoctor" element={<ViewDoctor />} />
      </Routes>
    </Router>
  );
};

export default App;
