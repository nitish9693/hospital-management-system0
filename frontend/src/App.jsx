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

import DoctorDashboard from "./pages/dashboard/DoctorDashboard";
import LabDashboard from "./pages/dashboard/LabDashboard";
import MedicalStoreDashboard from "./pages/dashboard/MedicalStoreDashboard";
import NurseDashboard from "./pages/dashboard/NurseDashboard";
import PharmacyDashboard from "./pages/dashboard/PharmacyDashboard";
import ReceptionistDashboard from "./pages/dashboard/ReceptionistDashboard";

import DoctorList from "./pages/Doctor/DoctorList";
import DoctorProfile from "./pages/Doctor/DoctorProfile";
import DoctorSpecializations from "./pages/Doctor/DoctorProfile"

import PatientList from "./pages/Patient/PatientList";
import PatientProfile from "./pages/Patient/PatientProfile.jsx";

import PrescriptionForm from "./components/forms/PrescriptionForm.jsx"

import Appointments from "./pages/Appointmant/AppointmentList";

import Inventory from "./pages/Pharmacy/Inventry"
import BillingList from "./pages/Billing/BillingList.jsx"
import BillForm from "./pages/Billing/BillForm.jsx"
import Orders from "./pages/Pharmacy/Order";

import Billing from "./pages/Pharmacy/Billing.jsx"

import DoctorForm from "./components/forms/DoctorFrom"
import NurseForm from "./components/forms/NurseForm"
import AppointmentForm from "./components/forms/AppointmentForm"
import PatientForm from "./components/forms/PatientForm"
import LabTest from "./pages/Lab/LabTest.jsx"
import LabTestForm from "./pages/Lab/LabTestForm.jsx"
import MedicalForm from "./pages/MedicalStore/MedicalStoreForm.jsx"
import MedicalList from "./pages/MedicalStore/MedicalStoreList.jsx"
import ReportList from "./pages/Reports/ReportList.jsx"
import ReportView from "./pages/Reports/ReportView.jsx"


import Staff from "./pages/Staff.jsx"
import User from "./pages/User.jsx"
import PrescriptionPage from "./pages/Prescription.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/doctor" element={<Doctor />} />
          <Route path="/patient" element={<Patient />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/receptionist" element={<Receptionist />} />

          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/lab-dashboard" element={<LabDashboard />} />
          <Route path="/medical-dashboard" element={<MedicalStoreDashboard />} />
          <Route path="/nurse-dashboard" element={<NurseDashboard />} />
          <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
          <Route path="/receptionist-dashboard" element={<ReceptionistDashboard />} />  {/* ✅ FIXED */}

          <Route path="/doctor-list" element={<DoctorList />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/doctor-specializations" element={<DoctorSpecializations />} />



          <Route path="/patient-list" element={<PatientList />} />
          <Route path="/patient-form" element={<PatientForm />} />
          <Route path="/patient/:id" element={<PatientProfile />} />
          <Route path="/appointment-list" element={<Appointments />} />

          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="/login" element={<Login />} />

          <Route path="/inventory" element={<Inventory />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/billing-list" element={<BillingList />} />
          <Route path="/bill-form" element={<BillForm />} />
          <Route path="/orders" element={<Orders />} />

          <Route path="/doctor-form" element={<DoctorForm />} />
          <Route path="/nurse-form" element={<NurseForm />} />
          <Route path="/patient-form" element={<PatientForm />} />
          <Route path="/prescription-form" element={<PrescriptionForm />} />

          <Route path="/appointment-form" element={<AppointmentForm />} />
          <Route path="/appointment-form/:id" element={<AppointmentForm />} />
          <Route path="/lab-tests" element={<LabTest />} />
          <Route path="/lab-test-form" element={<LabTestForm />} />
          <Route path="/medical-store-form" element={<MedicalForm />} />
          <Route path="/medical-store-list" element={<MedicalList />} />
          <Route path="/reports" element={<ReportList />} />
          <Route path="/reports/:id" element={<ReportView />} />

          <Route path="/staff-management" element={<Staff />} />
          <Route path="/prescription/:id" element={<PrescriptionPage />} />

          <Route path="/user" element={<User />} />

          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App;
