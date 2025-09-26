import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ReceptionistDashboard() {
    const [activeTab, setActiveTab] = useState("patients");
    const [patients, setPatients] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const navigate = useNavigate();

    const tabs = [
        { key: "patients", label: "Patients" },
        { key: "appointments", label: "Appointments" },
        { key: "doctors", label: "Doctors" },
    ];

    const tabClasses = (tab) =>
        `px-5 py-2 rounded-full font-semibold transition duration-200 shadow-sm 
        ${activeTab === tab
            ? "bg-red-500 text-white scale-105"
            : "bg-white text-gray-700 border border-gray-300 hover:bg-red-100 hover:text-red-600"
        }`;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [pRes, aRes, dRes] = await Promise.all([
                    axios.get("http://localhost:5000/api/patients"),
                    axios.get("http://localhost:5000/api/appointments"),
                    axios.get("http://localhost:5000/api/doctors"),
                ]);
                setPatients(pRes.data);
                setAppointments(aRes.data);
                setDoctors(dRes.data);
            } catch (err) {
                console.warn("API not available, using dummy data...");
                setPatients([
                    { id: 1, name: "John Doe", age: 32, condition: "Critical", lastvisit: "2025-09-20" },
                    { id: 2, name: "Jane Smith", age: 45, condition: "Stable", lastvisit: "2025-09-18" },
                ]);
                setAppointments([
                    { id: 101, patient: "John Doe", doctor: "Dr. Smith", date: "2025-09-23", status: "Pending" },
                    { id: 102, patient: "Jane Smith", doctor: "Dr. Johnson", date: "2025-09-24", status: "Completed" },
                ]);
                setDoctors([
                    { id: 201, name: "Dr. Smith", specialization: "Cardiology", availability: "Mon-Fri" },
                    { id: 202, name: "Dr. Johnson", specialization: "Neurology", availability: "Tue-Thu" },
                ]);
            }
        };
        fetchData();
    }, []);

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

            <div className="max-w-7xl mx-auto bg-white p-8 rounded-lg shadow-lg transition">
                {activeTab === "patients" && (
                    <PatientTab patients={patients} />
                )}

                {activeTab === "appointments" && (
                    <AppointmentTab
                        appointments={appointments}
                        navigate={navigate}
                        patients={patients}
                        doctors={doctors}
                    />
                )}

                {activeTab === "doctors" && (
                    <DoctorTab doctors={doctors} />
                )}
            </div>
        </div>
    );
}

function PatientTab({ patients }) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">Patient Management</h2>
            <div className="flex justify-center mb-6">
                <Link
                    to="/patient-form"
                    className="bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition"
                >
                    Add New Patient
                </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {patients.map((patient) => (
                    <div key={patient.id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">{patient.name}</h3>
                            <p className="text-gray-500 text-sm mt-1">ID: {patient.id}</p>
                            <p className="text-gray-600 mt-1">Age: {patient.age}</p>
                            <p className="mt-1">
                                Condition:{"-"}
                                <span
                                    className={`px-2 py-1 rounded-full text-white text-sm ${patient.condition === "Critical" ? "bg-red-500" : "bg-green-500"
                                        }`}
                                >
                                    {patient.condition}
                                </span>
                            </p>
                            <p className="text-gray-600 mt-1">Last Visit: {patient.lastvisit}</p>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Link
                                to={`/patient/${patient.id}`}
                                className="flex-1 bg-blue-500 text-white px-3 py-1 rounded-md text-center hover:bg-blue-600 transition"
                            >
                                View
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function AppointmentTab({ appointments, navigate, patients, doctors }) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">Appointment Management</h2>

            <div className="flex justify-center mb-6">
                <button
                    onClick={() => navigate("/appointment-form")}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition"
                >
                    New Appointment
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {appointments.map((appt) => (
                    <div key={appt.id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">{appt.patient}</h3>
                            <p className="text-gray-500 text-sm mt-1">Appointment ID: {appt.id}</p>
                            <p className="text-gray-600 mt-1">Doctor: {appt.doctor}</p>
                            <p className="text-gray-600 mt-1">Date: {appt.date}</p>
                            <p className="mt-1">
                                Status:{" "}
                                <span
                                    className={`px-2 py-1 rounded-full text-white text-sm ${appt.status === "Pending" ? "bg-yellow-500" : "bg-green-500"
                                        }`}
                                >
                                    {appt.status}
                                </span>
                            </p>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Link
                                to={`/appointment/${appt.id}`}
                                className="flex-1 bg-blue-500 text-white px-3 py-1 rounded-md text-center hover:bg-blue-600 transition"
                            >
                                View
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function DoctorTab({ doctors }) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">Doctor Management</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {doctors.map((doc) => (
                    <div key={doc.id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">{doc.name}</h3>
                            <p className="text-gray-500 text-sm mt-1">ID: {doc.id}</p>
                            <p className="text-gray-600 mt-1">Specialization: {doc.specialization}</p>
                            <p className="text-gray-600 mt-1">Availability: {doc.availability}</p>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Link
                                to={`/doctor/${doc.id}`}
                                className="flex-1 bg-blue-500 text-white px-3 py-1 rounded-md text-center hover:bg-blue-600 transition"
                            >
                                View
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
