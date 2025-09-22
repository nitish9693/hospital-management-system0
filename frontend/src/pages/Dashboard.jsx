import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    FaUserMd,
    FaUserInjured,
    FaCalendarCheck,
    FaPrescriptionBottleAlt,
    FaFlask,
    FaFileInvoiceDollar,
    FaUserFriends,
    FaUserTie,
} from "react-icons/fa";

const modules = [
    { id: 1, label: "Doctors", icon: FaUserMd, color: "from-blue-400 to-blue-600", path: "/doctor-list", api: "/api/doctors" },
    { id: 2, label: "Patients", icon: FaUserInjured, color: "from-teal-400 to-teal-600", path: "/patient-list", api: "/api/patients" },
    { id: 3, label: "Appointments", icon: FaCalendarCheck, color: "from-cyan-400 to-blue-400", path: "/appointment", api: "/api/appointments" },
    { id: 4, label: "Pharmacy", icon: FaPrescriptionBottleAlt, color: "from-green-400 to-green-600", path: "/pharmacy", api: "/api/pharmacy" },
    { id: 5, label: "Lab Reports", icon: FaFlask, color: "from-purple-400 to-indigo-500", path: "/lab", api: "/api/labs" },
    { id: 6, label: "Billing", icon: FaFileInvoiceDollar, color: "from-orange-400 to-yellow-500", path: "/billing-list", api: "/api/billing" },
    { id: 7, label: "Receptionist", icon: FaUserFriends, color: "from-pink-400 to-pink-600", path: "/receptionist", api: "/api/receptionists" },
    { id: 8, label: "Staff", icon: FaUserTie, color: "from-gray-400 to-gray-600", path: "/staff-management", api: "/api/staff" },
];

const dummyData = {
    doctors: [{ name: "Dr. John Smith", specialization: "Cardiology" }],
    patients: [{ name: "Jane Doe", age: 32 }],
    appointments: [{ patient: "Jane Doe", doctor: "Dr. John Smith", date: "2025-09-22" }],
    pharmacy: [{ name: "Paracetamol", stock: 100 }],
    labs: [{ patient: "Jane Doe", test: "Blood Test", status: "Pending" }],
    billing: [{ patient: "Jane Doe", amount: 500, status: "Paid" }],
    receptionists: [{ name: "Alice" }],
    staff: [{ name: "Bob", role: "Nurse" }],
};

const ModuleCard = ({ icon: Icon, label, color, path }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(path)}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
            <div className={`p-5 rounded-full text-white mb-4 bg-gradient-to-br ${color} flex items-center justify-center`}>
                <Icon size={28} />
            </div>
            <p className="text-lg font-semibold text-gray-800">{label}</p>
        </div>
    );
};

const DataCard = ({ title, data }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">{title}</h3>
            {data.length > 0 ? (
                <ul className="space-y-2">
                    {data.map((item, idx) => (
                        <li key={idx} className="text-gray-600">
                            {Object.entries(item).map(([key, value], i) => (
                                <span key={i} className="block">
                                    <span className="font-medium capitalize">{key}:</span> {value}
                                </span>
                            ))}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-400">No data available</p>
            )}
        </div>
    );
};

const HMSAdminDashboard = () => {
    const [data, setData] = useState({});

    useEffect(() => {
        modules.forEach(async (mod) => {
            try {
                const res = await axios.get(`http://your-backend.com${mod.api}`);
                setData((prev) => ({ ...prev, [mod.label.toLowerCase()]: res.data }));
            } catch (error) {
                // Use dummy data if API fails
                setData((prev) => ({
                    ...prev,
                    [mod.label.toLowerCase()]: dummyData[mod.label.toLowerCase().replace(" ", "-")] || [],
                }));
            }
        });
    }, []);

    return (
        <div className="p-8 min-h-screen bg-blue-50">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                <h1 className="text-4xl font-bold text-gray-800">Welcome to HMS Admin</h1>
                <button className="bg-blue-500 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-600 transition">
                    Add New
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {modules.map((mod) => (
                    <ModuleCard key={mod.id} {...mod} />
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.keys(data).length === 0 ? (
                    <p className="text-gray-600">Loading...</p>
                ) : (
                    Object.entries(data).map(([key, items]) => (
                        <DataCard key={key} title={key.replace("-", " ").toUpperCase()} data={items} />
                    ))
                )}
            </div>
        </div>
    );
};

export default HMSAdminDashboard;
