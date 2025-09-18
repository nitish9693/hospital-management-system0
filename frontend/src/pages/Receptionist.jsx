import { useState } from "react";
import { Link } from "react-router-dom";

export default function ReceptionistDashboard() {
    const [activeTab, setActiveTab] = useState("patients");

    const tabs = [
        { key: "patients", label: "Patients" },
        { key: "appointments", label: "Appointments" },
        { key: "doctors", label: "Doctors" },
        { key: "billing", label: "Billing" },
        // { key: "profile", label: "Profile" },
    ];

    const tabClasses = (tab) =>
        `px-5 py-2 rounded-full font-semibold transition duration-200 shadow-sm 
        ${activeTab === tab
            ? "bg-red-500 text-white scale-105"
            : "bg-white text-gray-700 border border-gray-300 hover:bg-red-100 hover:text-red-600"
        }`;

    const linkClasses = `block w-full px-4 py-2 text-left text-blue-600 hover:text-blue-800 hover:underline transition`;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-10">
            <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10">Receptionist Dashboard</h1>


            <div className="flex justify-center mb-10 flex-wrap gap-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={tabClasses(tab.key)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg transition">
                {activeTab === "patients" && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-700">Patient Management</h2>
                        <ul className="space-y-2">
                            <li><Link to="/patient-form" className={linkClasses}>➕ Add New Patient</Link></li>
                            <li><Link to="/patient-list" className={linkClasses}>🔍 View/Search Patients</Link></li>
                            {/* <li><Link to="/update-patient" className={linkClasses}>✏️ Update Patient Details</Link></li>
                            <li><Link to="/patient-history" className={linkClasses}>📋 Patient History / Reports</Link></li> */}
                        </ul>
                    </div>
                )}

                {activeTab === "appointments" && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-700">Appointment Management</h2>
                        <ul className="space-y-2">
                            <li><Link to="/appointment-form" className={linkClasses}>🗓️ Schedule Appointment</Link></li>
                            <li><Link to="/appointment-list" className={linkClasses}>📁 View/Edit/Cancel Appointments</Link></li>
                            <li><Link to="/appointment-calendar" className={linkClasses}>📆 Appointment Calendar</Link></li>
                        </ul>
                    </div>
                )}

                {activeTab === "doctors" && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-700">Doctor Management</h2>
                        <ul className="space-y-2">
                            <li><Link to="/doctors" className={linkClasses}>👨‍⚕️ Doctor List</Link></li>
                            <li><Link to="/doctor-schedule" className={linkClasses}>🕒 Doctor Availability / Schedule</Link></li>
                            <li><Link to="/assign-appointments" className={linkClasses}>📋 Assign Appointments</Link></li>
                        </ul>
                    </div>
                )}

                {activeTab === "billing" && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-700">Billing & Payments</h2>
                        <ul className="space-y-2">
                            <li><Link to="/generate-bill" className={linkClasses}>💰 Generate Bills</Link></li>
                            <li><Link to="/payment-records" className={linkClasses}>📑 Payment Records</Link></li>
                            <li><Link to="/invoice-print" className={linkClasses}>🖨️ Invoice / Receipt Print</Link></li>
                        </ul>
                    </div>
                )}

                {/* {activeTab === "profile" && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-700">Profile & Settings</h2>
                        <ul className="space-y-2">
                            <li><Link to="/update-profile" className={linkClasses}>⚙️ Update Profile</Link></li>
                            <li><Link to="/change-password" className={linkClasses}>🔐 Change Password</Link></li>
                            <li><Link to="/logout" className={linkClasses}>🚪 Logout</Link></li>
                        </ul>
                    </div>
                )} */}
            </div>
        </div>
    );
}
