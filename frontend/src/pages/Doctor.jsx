import { useState } from "react";
import {
    FaUserMd,
    FaFileMedical,
    FaCalendarCheck,
    FaVial,
    FaTachometerAlt,
} from "react-icons/fa";

export default function DoctorDashboard() {
    const [activeModule, setActiveModule] = useState("records");
    const [searchTerm, setSearchTerm] = useState("");

    // ------------------ DATA ------------------
    const [patients, setPatients] = useState([
        { id: 1, name: "Amit Sharma", age: 32, condition: "Diabetes", lastVisit: "2025-08-12" },
        { id: 2, name: "Priya Verma", age: 28, condition: "Asthma", lastVisit: "2025-09-05" },
        { id: 3, name: "Ravi Kumar", age: 45, condition: "Hypertension", lastVisit: "2025-07-30" },
    ]);
    const [editingPatient, setEditingPatient] = useState(null);

    const [prescriptions, setPrescriptions] = useState([
        { id: 1, patient: "Amit Sharma", medicine: "Metformin 500mg", date: "2025-09-15" },
        { id: 2, patient: "Priya Verma", medicine: "Salbutamol Inhaler", date: "2025-09-12" },
    ]);
    const [editingPrescription, setEditingPrescription] = useState(null);

    const [appointments, setAppointments] = useState([
        { id: 1, patient: "Ravi Kumar", date: "2025-09-20", status: "Scheduled" },
        { id: 2, patient: "Priya Verma", date: "2025-09-22", status: "Pending" },
    ]);
    const [editingAppointment, setEditingAppointment] = useState(null);

    const [labTests, setLabTests] = useState([
        { id: 1, patient: "Amit Sharma", test: "Blood Sugar", status: "Completed" },
        { id: 2, patient: "Ravi Kumar", test: "ECG", status: "Pending" },
    ]);
    const [editingLab, setEditingLab] = useState(null);

    const modules = [
        { id: "records", title: "Patient Records Access", icon: <FaFileMedical /> },
        { id: "prescription", title: "E-Prescription", icon: <FaUserMd /> },
        { id: "appointments", title: "Appointment Management", icon: <FaCalendarCheck /> },
        { id: "lab", title: "Lab Test Requests", icon: <FaVial /> },
        { id: "dashboard", title: "Dashboard", icon: <FaTachometerAlt /> },
    ];

    // ------------------ FILTER ------------------
    const filterData = (data) =>
        data.filter(
            (item) =>
                item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.patient?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.id.toString() === searchTerm
        );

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

            {/* Main */}
            <main className="flex-1 p-6">
                <h2 className="text-2xl font-semibold mb-4">
                    {modules.find((m) => m.id === activeModule)?.title}
                </h2>

                {activeModule !== "dashboard" && (
                    <div className="mb-4 flex space-x-2">
                        <input
                            type="text"
                            placeholder="Search by ID or Name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="border px-4 py-2 rounded-md flex-1"
                        />
                        <button
                            onClick={() => setSearchTerm(searchTerm)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-md"
                        >
                            Search
                        </button>
                    </div>
                )}

                {/* ---------------- Patient Records ---------------- */}
                {activeModule === "records" && (
                    <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">ID</th>
                                    <th className="border px-4 py-2">Name</th>
                                    <th className="border px-4 py-2">Age</th>
                                    <th className="border px-4 py-2">Condition</th>
                                    <th className="border px-4 py-2">Last Visit</th>
                                    <th className="border px-4 py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterData(patients).map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-50">
                                        <td className="border px-4 py-2">{p.id}</td>
                                        <td className="border px-4 py-2">
                                            {editingPatient?.id === p.id ? (
                                                <input
                                                    value={editingPatient.name}
                                                    onChange={(e) =>
                                                        setEditingPatient({ ...editingPatient, name: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                p.name
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingPatient?.id === p.id ? (
                                                <input
                                                    value={editingPatient.age}
                                                    onChange={(e) =>
                                                        setEditingPatient({ ...editingPatient, age: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded w-16"
                                                />
                                            ) : (
                                                p.age
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingPatient?.id === p.id ? (
                                                <input
                                                    value={editingPatient.condition}
                                                    onChange={(e) =>
                                                        setEditingPatient({ ...editingPatient, condition: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                p.condition
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">{p.lastVisit}</td>
                                        <td className="border px-4 py-2 space-x-2">
                                            {editingPatient?.id === p.id ? (
                                                <button
                                                    className="px-3 py-1 bg-blue-500 text-white rounded-md"
                                                    onClick={() => {
                                                        setPatients(
                                                            patients.map((pat) =>
                                                                pat.id === p.id ? editingPatient : pat
                                                            )
                                                        );
                                                        setEditingPatient(null);
                                                    }}
                                                >
                                                    Save
                                                </button>
                                            ) : (
                                                <>
                                                    <button className="px-3 py-1 bg-green-500 text-white rounded-md">
                                                        View
                                                    </button>
                                                    <button
                                                        className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                                                        onClick={() => setEditingPatient(p)}
                                                    >
                                                        Edit
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* ---------------- Prescriptions ---------------- */}
                {activeModule === "prescription" && (
                    <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">ID</th>
                                    <th className="border px-4 py-2">Patient</th>
                                    <th className="border px-4 py-2">Medicine</th>
                                    <th className="border px-4 py-2">Date</th>
                                    <th className="border px-4 py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterData(prescriptions).map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-50">
                                        <td className="border px-4 py-2">{p.id}</td>
                                        <td className="border px-4 py-2">
                                            {editingPrescription?.id === p.id ? (
                                                <input
                                                    value={editingPrescription.patient}
                                                    onChange={(e) =>
                                                        setEditingPrescription({ ...editingPrescription, patient: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                p.patient
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingPrescription?.id === p.id ? (
                                                <input
                                                    value={editingPrescription.medicine}
                                                    onChange={(e) =>
                                                        setEditingPrescription({ ...editingPrescription, medicine: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                p.medicine
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">{p.date}</td>
                                        <td className="border px-4 py-2 space-x-2">
                                            {editingPrescription?.id === p.id ? (
                                                <button
                                                    className="px-3 py-1 bg-blue-500 text-white rounded-md"
                                                    onClick={() => {
                                                        setPrescriptions(
                                                            prescriptions.map((pres) =>
                                                                pres.id === p.id ? editingPrescription : pres
                                                            )
                                                        );
                                                        setEditingPrescription(null);
                                                    }}
                                                >
                                                    Save
                                                </button>
                                            ) : (
                                                <>
                                                    <button className="px-3 py-1 bg-green-500 text-white rounded-md">
                                                        View
                                                    </button>
                                                    <button
                                                        className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                                                        onClick={() => setEditingPrescription(p)}
                                                    >
                                                        Edit
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* ---------------- Appointments ---------------- */}
                {activeModule === "appointments" && (
                    <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">ID</th>
                                    <th className="border px-4 py-2">Patient</th>
                                    <th className="border px-4 py-2">Date</th>
                                    <th className="border px-4 py-2">Status</th>
                                    <th className="border px-4 py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterData(appointments).map((a) => (
                                    <tr key={a.id} className="hover:bg-gray-50">
                                        <td className="border px-4 py-2">{a.id}</td>
                                        <td className="border px-4 py-2">
                                            {editingAppointment?.id === a.id ? (
                                                <input
                                                    value={editingAppointment.patient}
                                                    onChange={(e) =>
                                                        setEditingAppointment({ ...editingAppointment, patient: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                a.patient
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingAppointment?.id === a.id ? (
                                                <input
                                                    value={editingAppointment.date}
                                                    onChange={(e) =>
                                                        setEditingAppointment({ ...editingAppointment, date: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                a.date
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingAppointment?.id === a.id ? (
                                                <input
                                                    value={editingAppointment.status}
                                                    onChange={(e) =>
                                                        setEditingAppointment({ ...editingAppointment, status: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                a.status
                                            )}
                                        </td>
                                        <td className="border px-4 py-2 space-x-2">
                                            {editingAppointment?.id === a.id ? (
                                                <button
                                                    className="px-3 py-1 bg-blue-500 text-white rounded-md"
                                                    onClick={() => {
                                                        setAppointments(
                                                            appointments.map((app) =>
                                                                app.id === a.id ? editingAppointment : app
                                                            )
                                                        );
                                                        setEditingAppointment(null);
                                                    }}
                                                >
                                                    Save
                                                </button>
                                            ) : (
                                                <>
                                                    <button className="px-3 py-1 bg-green-500 text-white rounded-md">
                                                        View
                                                    </button>
                                                    <button
                                                        className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                                                        onClick={() => setEditingAppointment(a)}
                                                    >
                                                        Edit
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* ---------------- Lab Tests ---------------- */}
                {activeModule === "lab" && (
                    <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">ID</th>
                                    <th className="border px-4 py-2">Patient</th>
                                    <th className="border px-4 py-2">Test</th>
                                    <th className="border px-4 py-2">Status</th>
                                    <th className="border px-4 py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterData(labTests).map((t) => (
                                    <tr key={t.id} className="hover:bg-gray-50">
                                        <td className="border px-4 py-2">{t.id}</td>
                                        <td className="border px-4 py-2">
                                            {editingLab?.id === t.id ? (
                                                <input
                                                    value={editingLab.patient}
                                                    onChange={(e) =>
                                                        setEditingLab({ ...editingLab, patient: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                t.patient
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingLab?.id === t.id ? (
                                                <input
                                                    value={editingLab.test}
                                                    onChange={(e) =>
                                                        setEditingLab({ ...editingLab, test: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                t.test
                                            )}
                                        </td>
                                        <td className="border px-4 py-2">
                                            {editingLab?.id === t.id ? (
                                                <input
                                                    value={editingLab.status}
                                                    onChange={(e) =>
                                                        setEditingLab({ ...editingLab, status: e.target.value })
                                                    }
                                                    className="border px-2 py-1 rounded"
                                                />
                                            ) : (
                                                t.status
                                            )}
                                        </td>
                                        <td className="border px-4 py-2 space-x-2">
                                            {editingLab?.id === t.id ? (
                                                <button
                                                    className="px-3 py-1 bg-blue-500 text-white rounded-md"
                                                    onClick={() => {
                                                        setLabTests(
                                                            labTests.map((lab) =>
                                                                lab.id === t.id ? editingLab : lab
                                                            )
                                                        );
                                                        setEditingLab(null);
                                                    }}
                                                >
                                                    Save
                                                </button>
                                            ) : (
                                                <>
                                                    <button className="px-3 py-1 bg-green-500 text-white rounded-md">
                                                        View
                                                    </button>
                                                    <button
                                                        className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                                                        onClick={() => setEditingLab(t)}
                                                    >
                                                        Edit
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* ---------------- Dashboard ---------------- */}
                {activeModule === "dashboard" && (
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                        <ul className="space-y-2">
                            <li>🧑‍⚕️ Total Patients Today: 18</li>
                            <li>📅 Pending Appointments: 5</li>
                            <li>🧪 Pending Lab Reports: 3</li>
                            <li>⚠️ Critical Patients: 2</li>
                        </ul>
                    </div>
                )}
            </main>
        </div>
    );
}
