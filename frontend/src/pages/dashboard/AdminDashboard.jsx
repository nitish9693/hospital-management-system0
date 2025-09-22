import { useState } from "react";
import { FaUsers, FaClipboardList, FaHospital, FaFileInvoiceDollar, FaSearch, FaChartPie } from "react-icons/fa";

export default function AdminDashboard() {
    const [activeModule, setActiveModule] = useState("user");

    const modules = [
        { id: "user", title: "User Management", desc: "Create roles (Doctor, Nurse, Lab Technician, Pharmacist, Patient).", icon: <FaUsers /> },
        { id: "staff", title: "Staff Management", desc: "Track attendance, salaries, duty shifts.", icon: <FaClipboardList /> },
        { id: "hospital", title: "Hospital Operations", desc: "Bed availability, room allocation, emergency alerts.", icon: <FaHospital /> },
        { id: "finance", title: "Financial Reports", desc: "Income, expenses, billing reports.", icon: <FaFileInvoiceDollar /> },
        { id: "audit", title: "Audit Logs", desc: "Track every activity for transparency.", icon: <FaSearch /> },
        { id: "analytics", title: "Analytics & Insights", desc: "Reports on hospital efficiency, patient satisfaction, medicine usage, etc.", icon: <FaChartPie /> }
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">

            <aside className="w-64 bg-white shadow-lg p-4">
                <h1 className="text-xl font-bold mb-6 text-center">Admin Dashboard</h1>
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
<<<<<<< HEAD
}
=======
};

export default AdminDashboard;
>>>>>>> 571f198c50418ef279d2664d5652273aaf549c86
