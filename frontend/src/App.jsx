import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard"
import Doctor from "./pages/Doctor"
import Patient from "./pages/Patient"
import Appointment from "./pages/Appointment";
import Lab from "./pages/Lab"
import Pharmacy from "./pages/Pharmacy"
import Receptionist from "./pages/Receptionist"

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

import DoctorList from "./pages/Doctor/DoctorList";
import DoctorProfile from "./pages/Doctor/DoctorProfile";
import DoctorSpecializations from "./pages/Doctor/DoctorProfile"

import PatientList from "./pages/Patient/PatientList";
import PatientForm from "./pages/Patient/PatientForm"
import PatientProfile from "./pages/Patient/PatientProfile"

import Inventory from "./pages/Pharmacy/Inventry"
import Billing from "./pages/Pharmacy/Billing"
import Orders from "./pages/Pharmacy/Order";

function App() {

  return (
    <>
      <Router>

        <Routes>
          {/* Home route */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
          </Route>

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/doctor" element={<Doctor />} />
          <Route path="/patient" element={<Patient />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/receptionist" element={<Receptionist />} />

          {/* Dashboards */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/lab-dashboard" element={<LabDashboard />} />
          <Route path="/medical-dashboard" element={<MedicalStoreDashboard />} />
          <Route path="/nurse-dashboard" element={<NurseDashboard />} />
          <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
          <Route path="/recptionist-dashboard" element={<ReceptionistDashboard />} />

          {/* Doctor */}
          <Route path="/doctor-list" element={<DoctorList />} />
          <Route path="/doctor-profile" element={<DoctorProfile />} />
          <Route path="/doctor-specializations" element={<DoctorSpecializations />} />
          <Route path="/doctor-profile/:id" element={<DoctorProfile />} />

          {/* Patient */}
          <Route path="/patient-list" element={<PatientList />} />
          <Route path="/patient-form" element={<PatientForm />} />
          <Route path="/patient-profile" element={<PatientProfile />} />

          {/* Auth */}
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="/login" element={<Login />} />


          <Route path="/inventory" element={<Inventory />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/orders" element={<Orders />} />

          {/* 404 */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>


      </Router>
    </>
  )
}

export default App;