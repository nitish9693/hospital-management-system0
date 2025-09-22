import { useState } from "react";
import {
    FaUsers,
    FaClipboardList,
    FaHospital,
    FaFileInvoiceDollar,
    FaSearch,
    FaChartPie,
} from "react-icons/fa";

export default function AdminDashboard() {
    const [activeModule, setActiveModule] = useState("user");

    const modules = [
        {
            id: "user",
            title: "User Management",
            desc: "Create roles (Doctor, Nurse, Lab Technician, Pharmacist, Patient).",
            icon: <FaUsers className="text-2xl" />,
        },
        {
            id: "staff",
            title: "Staff Management",
            desc: "Track attendance, salaries, duty shifts.",
            icon: <FaClipboardList className="text-2xl" />,
        },
        {
            id: "hospital",
            title: "Hospital Operations",
            desc: "Bed availability, room allocation, emergency alerts.",
            icon: <FaHospital className="text-2xl" />,
        },
        {
            id: "finance",
            title: "Financial Reports",
            desc: "Income, expenses, billing reports.",
            icon: <FaFileInvoiceDollar className="text-2xl" />,
        },
        {
            id: "audit",
            title: "Audit Logs",
            desc: "Track every activity for transparency.",
            icon: <FaSearch className="text-2xl" />,
        },
        {
            id: "analytics",
            title: "Analytics & Insights",
            desc: "Reports on hospital efficiency, patient satisfaction, medicine usage, etc.",
            icon: <FaChartPie className="text-2xl" />,
        },
    ];

    const activeData = modules.find((m) => m.id === activeModule);

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
                <h1 className="text-2xl font-bold mb-6 text-center">Admin Dashboard</h1>
                <nav className="space-y-3 flex-1">
                    {modules.map((mod) => (
                        <button
                            key={mod.id}
                            className={`w-full flex items-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${activeModule === mod.id
                                    ? "bg-blue-500 text-white shadow-md"
                                    : "text-gray-700 hover:bg-gray-200"
                                }`}
                            onClick={() => setActiveModule(mod.id)}
                        >
                            <span className="mr-3">{mod.icon}</span>
                            {mod.title}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-6">
                {/* Metrics cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div className="bg-green-100 p-4 rounded-xl shadow flex flex-col items-start">
                        <h3 className="text-2xl font-bold">$4500</h3>
                        <p className="text-gray-700">Today's Sales</p>
                    </div>
                    <div className="bg-yellow-100 p-4 rounded-xl shadow flex flex-col items-start">
                        <h3 className="text-2xl font-bold">15</h3>
                        <p className="text-gray-700">Low Stock Items</p>
                    </div>
                    <div className="bg-blue-100 p-4 rounded-xl shadow flex flex-col items-start">
                        <h3 className="text-2xl font-bold">8</h3>
                        <p className="text-gray-700">Pending Orders</p>
                    </div>
                    <div className="bg-purple-100 p-4 rounded-xl shadow flex flex-col items-start">
                        <h3 className="text-2xl font-bold">250</h3>
                        <p className="text-gray-700">Total Medicines</p>
                    </div>
                </div>

                {/* Active module card */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center mb-4">
                        <div className="text-blue-500 text-5xl mr-4">{activeData?.icon}</div>
                        <div>
                            <h2 className="text-2xl font-bold">{activeData?.title}</h2>
                            <p className="text-gray-600">{activeData?.desc}</p>
                        </div>
                    </div>
                    {/* Example of content: you can replace with actual tables or charts */}
                    <div className="mt-4">
                        <p className="text-gray-500">Here you can add table, charts, or forms for this module.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
