import { useState } from "react";
import Layout from "../components/Layout";
import { FaUser, FaCalendarAlt, FaPills, FaFlask, FaCapsules } from "react-icons/fa";

export default function PatientDashboard() {
    const [patient] = useState({
        id: 123,
        name: "Rahul Sharma",
        age: 29,
        gender: "Male",
        contact: "+91 9876543210",
    });

    const [appointments] = useState([
        { id: 1, date: "2025-09-12", doctor: "Dr. Mehta", status: "Upcoming" },
        { id: 2, date: "2025-08-05", doctor: "Dr. Gupta", status: "Completed" },
    ]);

    const [prescriptions] = useState([
        { id: 1, medicine: "Paracetamol", dosage: "500mg", duration: "5 days" },
        { id: 2, medicine: "Amoxicillin", dosage: "250mg", duration: "7 days" },
    ]);

    const [medicines] = useState([
        { id: 1, name: "Vitamin D", quantity: "30 tablets" },
        { id: 2, name: "Cough Syrup", quantity: "100ml" },
    ]);

    const [labReports] = useState([
        { id: 1, testName: "Blood Test", result: "Normal", date: "2025-07-21" },
        { id: 2, testName: "X-Ray", result: "Fracture Detected", date: "2025-08-02" },
    ]);

    return (
        <Layout>
            <div className="min-h-screen bg-gray-100 p-6 space-y-6">
                <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">🩺 Patient Dashboard</h2>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Patient Info */}
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <div className="flex items-center gap-3 mb-4">
                            <FaUser className="text-blue-600 text-2xl" />
                            <h3 className="text-2xl font-semibold">Patient Info</h3>
                        </div>
                        <p><b>Name:</b> {patient.name}</p>
                        <p><b>Age:</b> {patient.age}</p>
                        <p><b>Gender:</b> {patient.gender}</p>
                        <p><b>Contact:</b> {patient.contact}</p>
                    </div>

                    {/* Appointments */}
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <div className="flex items-center gap-3 mb-4">
                            <FaCalendarAlt className="text-green-600 text-2xl" />
                            <h3 className="text-2xl font-semibold">Appointments</h3>
                        </div>
                        <ul className="space-y-2">
                            {appointments.map((a) => (
                                <li key={a.id} className="p-3 border rounded-lg flex justify-between items-center hover:bg-gray-50 transition">
                                    <span>{a.date} with <b>{a.doctor}</b></span>
                                    <span className={`px-3 py-1 rounded-full text-sm ${a.status === "Upcoming" ? "bg-green-200 text-green-800" : "bg-blue-200 text-blue-800"}`}>
                                        {a.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Lab Reports */}
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <div className="flex items-center gap-3 mb-4">
                            <FaFlask className="text-red-600 text-2xl" />
                            <h3 className="text-2xl font-semibold">Lab Reports</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-1">
                            {labReports.map((r) => (
                                <li key={r.id}>{r.testName} - {r.result} ({r.date})</li>
                            ))}
                        </ul>
                    </div>

                    {/* Prescriptions */}
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <div className="flex items-center gap-3 mb-4">
                            <FaPills className="text-yellow-600 text-2xl" />
                            <h3 className="text-2xl font-semibold">Prescriptions</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-1">
                            {prescriptions.map((p) => (
                                <li key={p.id}>{p.medicine} - {p.dosage} ({p.duration})</li>
                            ))}
                        </ul>
                    </div>

                    {/* Medicines */}
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <div className="flex items-center gap-3 mb-4">
                            <FaCapsules className="text-purple-600 text-2xl" />
                            <h3 className="text-2xl font-semibold">Medicines</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-1">
                            {medicines.map((m) => (
                                <li key={m.id}>{m.name} - {m.quantity}</li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </Layout>
    );
}
