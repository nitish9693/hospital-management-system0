import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // ✅ navigate add
import axios from "axios";
import {
    FaUserMd,
    FaFileMedical,
    FaCalendarCheck,
    FaVial,
    FaTachometerAlt,
} from "react-icons/fa";

export default function DoctorDashboard() {
    const location = useLocation();
    const navigate = useNavigate(); // ✅ useNavigate hook

    const queryParams = new URLSearchParams(location.search);
    const highlightId = queryParams.get("highlight");

    const [activeModule, setActiveModule] = useState("records");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [highlightedRowId, setHighlightedRowId] = useState(null);

    const [patients, setPatients] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [labTests, setLabTests] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [pRes, prRes, aRes, lRes] = await Promise.all([
                    axios.get("http://localhost:5000/api/patients"),
                    axios.get("http://localhost:5000/api/prescriptions"),
                    axios.get("http://localhost:5000/api/appointments"),
                    axios.get("http://localhost:5000/api/labtests"),
                ]);

                setPatients(pRes.data);
                setPrescriptions(prRes.data);
                setAppointments(aRes.data);
                setLabTests(lRes.data);

                if (highlightId) {
                    const patient = pRes.data.find((p) => p.id.toString() === highlightId);
                    if (patient) {
                        setSelectedRecord(patient);
                        setHighlightedRowId(patient.id);
                    }
                }
            } catch (err) {
                console.warn("API not available, using dummy data...");

                // Dummy Patients
                const dummyPatients = [
                    { id: 1, name: "John Doe", age: 32, condition: "Critical", lastvisit: "2025-09-20" },
                    { id: 2, name: "Jane Smith", age: 45, condition: "Stable", lastvisit: "2025-09-18" },
                ];

                // Dummy Prescriptions
                const dummyPrescriptions = [
                    { id: 101, patient: "John Doe", medicine: "Paracetamol", date: "2025-09-20" },
                    { id: 102, patient: "Jane Smith", medicine: "Amoxicillin", date: "2025-09-19" },
                ];

                // Dummy Appointments
                const dummyAppointments = [
                    { id: 201, patient: "John Doe", date: "2025-09-23", status: "Pending" },
                    { id: 202, patient: "Jane Smith", date: "2025-09-24", status: "Completed" },
                ];

                // Dummy Lab Tests
                const dummyLabTests = [
                    { id: 301, patient: "John Doe", test: "Blood Test", status: "Pending" },
                    { id: 302, patient: "Jane Smith", test: "X-Ray", status: "Completed" },
                ];

                setPatients(dummyPatients);
                setPrescriptions(dummyPrescriptions);
                setAppointments(dummyAppointments);
                setLabTests(dummyLabTests);

                if (highlightId) {
                    const patient = dummyPatients.find((p) => p.id.toString() === highlightId);
                    if (patient) {
                        setSelectedRecord(patient);
                        setHighlightedRowId(patient.id);
                    }
                }
            }
        };

        fetchData();
    }, [highlightId]);

    // Modules
    const modules = [
        { id: "records", title: "Patient Records Access", icon: <FaFileMedical /> },
        { id: "prescription", title: "E-Prescription", icon: <FaUserMd /> },
        { id: "appointments", title: "Appointment Management", icon: <FaCalendarCheck /> },
        { id: "lab", title: "Lab Test Requests", icon: <FaVial /> },
        { id: "dashboard", title: "Dashboard", icon: <FaTachometerAlt /> },
    ];

    // Filter
    const filterData = (data) =>
        data.filter(
            (item) =>
                item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.patient?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.id.toString() === searchTerm
        );

    const handleView = (record) => {
        setSelectedRecord(record);
        setHighlightedRowId(record.id);
    };

    const handleAddPrescription = (patient) => {
        navigate(`/prescription-form?patientId=${patient.id}`);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">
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
                    </div>
                )}

                {activeModule === "records" && (
                    <Table
                        headers={["ID", "Name", "Age", "Condition", "Last Visit"]}
                        data={filterData(patients)}
                        onView={handleView}
                        highlightedRowId={highlightedRowId}
                        onAddPrescription={handleAddPrescription} // ✅ pass function
                    />
                )}

                {activeModule === "prescription" && (
                    <Table
                        headers={["ID", "Patient", "Medicine", "Date"]}
                        data={filterData(prescriptions)}
                        onView={handleView}
                        highlightedRowId={highlightedRowId}
                    />
                )}

                {activeModule === "appointments" && (
                    <Table
                        headers={["ID", "Patient", "Date", "Status"]}
                        data={filterData(appointments)}
                        onView={handleView}
                        highlightedRowId={highlightedRowId}
                    />
                )}

                {activeModule === "lab" && (
                    <Table
                        headers={["ID", "Patient", "Test", "Status"]}
                        data={filterData(labTests)}
                        onView={handleView}
                        highlightedRowId={highlightedRowId}
                    />
                )}

                {activeModule === "dashboard" && (
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
                        <ul className="space-y-2">
                            <li>🧑‍⚕️ Total Patients Today: {patients.length}</li>
                            <li>
                                📅 Pending Appointments:{" "}
                                {appointments.filter((a) => a.status === "Pending").length}
                            </li>
                            <li>
                                🧪 Pending Lab Reports:{" "}
                                {labTests.filter((l) => l.status === "Pending").length}
                            </li>
                            <li>
                                ⚠️ Critical Patients:{" "}
                                {patients.filter((p) => p.condition === "Critical").length}
                            </li>
                        </ul>
                    </div>
                )}

                {/* Record view modal */}
                {selectedRecord && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
                            <h3 className="text-xl font-semibold mb-4">Record Details</h3>
                            <pre className="bg-gray-100 p-4 rounded text-sm">
                                {JSON.stringify(selectedRecord, null, 2)}
                            </pre>
                            <button
                                onClick={() => setSelectedRecord(null)}
                                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-md"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

function Table({ headers, data, onView, highlightedRowId, onAddPrescription }) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        {headers.map((h, i) => (
                            <th key={i} className="border px-4 py-2">
                                {h}
                            </th>
                        ))}
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr
                            key={row.id}
                            className={`hover:bg-gray-50 ${row.id === highlightedRowId ? "bg-yellow-100" : ""
                                }`}
                        >
                            {headers.map((h, i) => {
                                const key = h.toLowerCase().replace(" ", "");
                                return (
                                    <td key={i} className="border px-4 py-2">
                                        {row[key] || row[h.toLowerCase()]}
                                    </td>
                                );
                            })}
                            <td className="border px-4 py-2 space-x-2">
                                <button
                                    className="px-3 py-1 bg-green-500 text-white rounded-md"
                                    onClick={() => onView(row)}
                                >
                                    View
                                </button>
                                {onAddPrescription && (
                                    <button
                                        className="px-3 py-1 bg-blue-500 text-white rounded-md"
                                        onClick={() => onAddPrescription(row)}
                                    >
                                        Add Prescription
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
