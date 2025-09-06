import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import {
    FaUserMd,
    FaUserInjured,
    FaCalendarCheck,
    FaPrescriptionBottleAlt,
    FaFlask,
    FaFileInvoiceDollar,
} from "react-icons/fa";

const modules = [
    { id: 1, label: "Doctors", icon: FaUserMd, color: "from-blue-400 to-blue-600", path: "/doctor" },
    { id: 2, label: "Patients", icon: FaUserInjured, color: "from-teal-400 to-teal-600", path: "/patient" },
    { id: 3, label: "Appointments", icon: FaCalendarCheck, color: "from-cyan-400 to-blue-400", path: "/appointment" },
    { id: 4, label: "Pharmacy", icon: FaPrescriptionBottleAlt, color: "from-green-400 to-green-600", path: "/pharmacy" },
    { id: 5, label: "Lab Reports", icon: FaFlask, color: "from-purple-400 to-indigo-500", path: "/lab" },
    { id: 6, label: "Billing", icon: FaFileInvoiceDollar, color: "from-orange-400 to-yellow-500", path: "/billing" },
];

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

const HMSDashboard = () => {
    return (
        <Layout>
            <div className="p-8 min-h-screen bg-blue-50">
                {/* Top Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                    <h1 className="text-4xl font-bold text-gray-800">Welcome to HMS</h1>
                    <button className="bg-blue-500 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-600 transition">
                        Add New
                    </button>
                </div>

                {/* Module Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {modules.map((mod) => (
                        <ModuleCard key={mod.id} {...mod} />
                    ))}
                </div>

                {/* Recent Activities / Reports */}
                <div className="mt-12">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Recent Activities</h2>
                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <p className="text-gray-600">No recent activity yet.</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default HMSDashboard;
