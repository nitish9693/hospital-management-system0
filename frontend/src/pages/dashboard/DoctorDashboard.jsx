import { useState } from "react";
import { FaUserMd, FaFileMedical, FaCalendarCheck, FaVial, FaTachometerAlt, FaComments } from "react-icons/fa";

export default function DoctorDashboard() {
    const [activeModule, setActiveModule] = useState("records");

    const modules = [
        { id: "records", title: "Patient Records Access", desc: "Doctors can view medical history, previous reports, allergies, ongoing medications.", icon: <FaFileMedical /> },
        { id: "prescription", title: "E-Prescription", desc: "Send digital prescriptions directly to the Medical Store or patient’s account.", icon: <FaUserMd /> },
        { id: "appointments", title: "Appointment Management", desc: "Accept, reschedule, or cancel appointments.", icon: <FaCalendarCheck /> },
        { id: "lab", title: "Lab Test Requests", desc: "Order lab tests for patients and get results digitally.", icon: <FaVial /> },
        { id: "dashboard", title: "Dashboard", desc: "Quick overview of today’s appointments, critical patients, pending lab reports.", icon: <FaTachometerAlt /> },
        { id: "communication", title: "Communication", desc: "Chat/notify patients for follow-ups.", icon: <FaComments /> }
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg p-4">
                <h1 className="text-xl font-bold mb-6 text-center">Doctor Module</h1>
                <nav className="space-y-2">
                    {modules.map((mod) => (
                        <button
                            key={mod.id}
                            className={`w-full flex items-center px-3 py-2 rounded-md font-medium ${activeModule === mod.id
                                    ? "bg-blue-500 text-white"
                                    : "hover:bg-gray-200 text-gray-700"
                                }`}
                            onClick={() => setActiveModule(mod.id)}
                        >
                            <span className="mr-2">{mod.icon}</span> {mod.title}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6">
                <h2 className="text-2xl font-semibold mb-4">
                    {modules.find((m) => m.id === activeModule)?.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {modules.map(
                        (mod) =>
                            activeModule === mod.id && (
                                <div key={mod.id} className="bg-white rounded-xl shadow-md p-6">
                                    <div className="text-blue-500 text-4xl mb-4">{mod.icon}</div>
                                    <h3 className="text-lg font-semibold mb-2">{mod.title}</h3>
                                    <p className="text-gray-600">{mod.desc}</p>
                                </div>
                            )
                    )}
                </div>
            </main>
        </div>
    );
}