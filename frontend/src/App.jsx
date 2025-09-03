import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard"
import Doctor from "./pages/Doctor"
import Patient from "./pages/Patient"
import Appointment from "./pages/Appointment";
import Lab from "./pages/Lab"
import Pharmacy from "./pages/Pharmacy"

import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import ForgetPassword from "./pages/auth/ForgetPassword"
import PageNotFound from "./pages/PageNotFound";

import AdminDashboard from "./pages/dashboard/AdminDashboard";
import DoctorDashboard from "./pages/dashboard/DoctorDashboard";
import LabDashboard from "./pages/dashboard/AdminDashboard";
import MedicalStoreDashboard from "./pages/dashboard/MedicalStoreDashboard";
import NurseDashboard from "./pages/dashboard/NurseDashboard";
import PharmacyDashboard from "./pages/dashboard/PharmacyDashboard";
import ReceptionistDashboard from "./pages/dashboard/ReceptionistDashboard";


function App() {

  return (
    <>
      <Router>

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/doctor" element={<Doctor />} />
          <Route path="/patient" element={<Patient />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/lab-dashboard" element={<LabDashboard />} />
          <Route path="/medical-dashboard" element={<MedicalStoreDashboard />} />
          <Route path="/nurse-dashboard" element={<NurseDashboard />} />
          <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
          <Route path="/recptionist-dashboard" element={<ReceptionistDashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>

      </Router>
    </>
  )
}

export default App;