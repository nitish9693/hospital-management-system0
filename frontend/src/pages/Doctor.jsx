import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
    FaCalendarCheck,
    FaUserInjured,
    FaFlask,
    FaPrescriptionBottleAlt,
} from "react-icons/fa";

// Dummy API base URL
const API_BASE = "https://dummy-hms-api.com";

const StatCard = ({ icon: Icon, label, value, color, path }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(path)}
            className="flex items-center p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition cursor-pointer"
        >
            <div className={`p-3 rounded-full text-white bg-gradient-to-br ${color} mr-4`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-gray-500 text-sm">{label}</p>
                <p className="text-xl font-semibold">{value}</p>
            </div>
        </div>
    );
};

const AppointmentCard = ({ patient, time, status, path }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(path)}
            className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer flex justify-between items-center"
        >
            <div>
                <p className="font-semibold text-gray-800">{patient}</p>
                <p className="text-gray-500">{time}</p>
            </div>
            <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
            >
                {status}
            </span>
        </div>
    );
};

const DoctorDashboard = () => {
    const [stats, setStats] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [labReports, setLabReports] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch stats
        axios
            .get(`${API_BASE}/doctor/stats`)
            .then((res) => setStats(res.data))
            .catch(() => {
                setStats([
                    { label: "Today's Appointments", value: 8, icon: FaCalendarCheck, color: "from-blue-400 to-blue-600", path: "/appointments" },
                    { label: "Patients Today", value: 12, icon: FaUserInjured, color: "from-teal-400 to-teal-600", path: "/patients" },
                    { label: "Pending Lab Reports", value: 3, icon: FaFlask, color: "from-purple-400 to-indigo-500", path: "/lab-reports" },
                    { label: "Prescriptions Pending", value: 5, icon: FaPrescriptionBottleAlt, color: "from-green-400 to-green-600", path: "/prescriptions" },
                ]);
            });

        // Fetch upcoming appointments
        axios
            .get(`${API_BASE}/doctor/appointments`)
            .then((res) => setAppointments(res.data))
            .catch(() => {
                setAppointments([
                    { patient: "Alice", time: "10:00 AM", status: "Pending", path: "/patients/1" },
                    { patient: "Bob", time: "11:30 AM", status: "Confirmed", path: "/patients/2" },
                    { patient: "Charlie", time: "01:00 PM", status: "Pending", path: "/patients/3" },
                ]);
            });

        // Fetch recent patients
        axios
            .get(`${API_BASE}/doctor/patients`)
            .then((res) => setPatients(res.data))
            .catch(() => {
                setPatients([
                    { name: "Alice", id: 1 },
                    { name: "Bob", id: 2 },
                    { name: "Charlie", id: 3 },
                ]);
            });

        // Fetch lab reports
        axios
            .get(`${API_BASE}/doctor/lab-reports`)
            .then((res) => setLabReports(res.data))
            .catch(() => {
                setLabReports([
                    { patient: "Alice", test: "Blood Test", id: 101 },
                    { patient: "Bob", test: "X-Ray", id: 102 },
                ]);
            });
    }, []);

    return (
        <Layout>
            <div className="p-8 min-h-screen bg-blue-50">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                    <h1 className="text-4xl font-bold text-gray-800">Dr. John Doe</h1>
                    <button className="bg-blue-500 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-600 transition">
                        Profile
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, idx) => (
                        <StatCard key={idx} {...stat} />
                    ))}
                </div>

                {/* Upcoming Appointments */}
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-800">Upcoming Appointments</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {appointments.map((appt, idx) => (
                            <AppointmentCard key={idx} {...appt} />
                        ))}
                    </div>
                </div>

                {/* Recent Patients */}
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-800">Recent Patients</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {patients.map((patient) => (
                            <div
                                key={patient.id}
                                onClick={() => navigate(`/patients/${patient.id}`)}
                                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
                            >
                                <p className="font-semibold text-gray-800">{patient.name}</p>
                                <p className="text-gray-500">View patient details</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pending Lab Reports */}
                <div>
                    <h2 className="text-2xl font-semibold mb-4 text-gray-800">Pending Lab Reports</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {labReports.map((report) => (
                            <div
                                key={report.id}
                                onClick={() => navigate(`/lab-reports/${report.id}`)}
                                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
                            >
                                <p className="font-semibold text-gray-800">{report.patient}</p>
                                <p className="text-gray-500">{report.test}</p>
                                <p className="text-gray-400 text-sm">View details</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default DoctorDashboard;
