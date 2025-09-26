import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import LabTestPage from "./Lab";

export default function DoctorDashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const queryParams = new URLSearchParams(location.search);
    const highlightId = queryParams.get("highlight");

    const [activeModule, setActiveModule] = useState("records");
    const [searchTerm, setSearchTerm] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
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
            } catch (err) {
                console.warn("API not available, using dummy data...");
                setPatients([
                    { id: 1, name: "John Doe", age: 32, condition: "Critical", lastvisit: "2025-09-20" },
                    { id: 2, name: "Jane Smith", age: 45, condition: "Stable", lastvisit: "2025-09-18" },
                ]);
                setPrescriptions([
                    { id: 101, patient: "John Doe", medicine: "Paracetamol", date: "2025-09-20", notes: "Take after meals" },
                    { id: 102, patient: "Jane Smith", medicine: "Amoxicillin", date: "2025-09-19", notes: "Twice daily for 5 days" },
                ]);
                setAppointments([
                    { id: 201, patient: "John Doe", date: "2025-09-23", status: "Pending" },
                    { id: 202, patient: "Jane Smith", date: "2025-09-24", status: "Completed" },
                ]);
                setLabTests([
                    { id: 301, patient: "John Doe", test: "Blood Test", status: "Pending" },
                    { id: 302, patient: "Jane Smith", test: "X-Ray", status: "Completed" },
                ]);
            }
        };
        fetchData();
    }, [highlightId]);

    const modules = [
        { id: "records", title: "Patient Records" },
        { id: "prescription", title: "E-Prescriptions" },
        { id: "appointments", title: "Appointments" },
        { id: "lab", title: "Lab Tests" },
    ];

    const filterData = (data) =>
        data.filter(
            (item) =>
                item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.patient?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toString() === searchQuery
        );

    const handleView = (record, type) => {
        if (type === "patient") navigate(`/patient/${record.id}`);
        else if (type === "prescription") navigate(`/prescription/${record.id}`);
        else alert(JSON.stringify(record, null, 2));
    };

    const handleAddPrescription = (patient) => {
        navigate(`/prescription-form?patientId=${patient.id}`);
    };

    const handleSearchClick = () => setSearchQuery(searchTerm);

    return (
        <div className="min-h-screen flex flex-col items-center bg-gray-50 p-6">
            {/* Header */}
            <header className="mb-6 text-center">
                <h1 className="text-3xl font-bold text-gray-800">Doctor Dashboard</h1>
            </header>

            {/* Module Tabs */}
            <div className="flex justify-center flex-wrap gap-3 mb-6">
                {modules.map((mod) => (
                    <button
                        key={mod.id}
                        className={`px-4 py-2 rounded-lg font-semibold ${activeModule === mod.id
                            ? "bg-blue-600 text-white"
                            : "bg-white border hover:bg-gray-100"
                            }`}
                        onClick={() => setActiveModule(mod.id)}
                    >
                        {mod.title}
                    </button>
                ))}
            </div>

            {/* Search Bar */}
            <div className="mb-6 flex justify-center flex-wrap gap-2">
                <input
                    type="text"
                    placeholder="Search by ID or Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-80 md:w-96 border px-4 py-2 rounded-lg shadow-sm"
                />
                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    onClick={handleSearchClick}
                >
                    Search
                </button>
            </div>

            {/* Module Content */}
            <div className="w-full max-w-7xl">
                {activeModule === "records" && (
                    <CardList
                        data={filterData(patients)}
                        type="patient"
                        onView={handleView}
                        onAddPrescription={handleAddPrescription}
                    />
                )}
                {activeModule === "prescription" && (
                    <CardList
                        data={filterData(prescriptions)}
                        type="prescription"
                        onView={handleView}
                    />
                )}
                {activeModule === "appointments" && (
                    <CardList
                        data={filterData(appointments)}
                        type="appointment"
                        onView={handleView}
                    />
                )}
                {activeModule === "lab" && (
                    <LabTestPage
                        labTests={filterData(labTests)}
                        onView={handleView}
                    />
                )}
            </div>
        </div>
    );
}

function CardList({ data, type, onView, onAddPrescription }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {data.length === 0 && (
                <p className="col-span-full text-center text-gray-500">No data found.</p>
            )}
            {data.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition w-full">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            {type === "patient" ? item.name : item.patient || item.test}
                        </h3>
                        <p className="text-gray-500 mb-2">ID: {item.id}</p>

                        {type === "patient" && (
                            <>
                                <p>Age: {item.age}</p>
                                <p>
                                    Condition:{" "}
                                    <span className={`px-2 py-1 rounded-full text-white ${item.condition === "Critical" ? "bg-red-500" : "bg-green-500"}`}>
                                        {item.condition}
                                    </span>
                                </p>
                                <p>Last Visit: {item.lastvisit}</p>
                            </>
                        )}
                        {type === "prescription" && (
                            <>
                                <p>Medicine: {item.medicine}</p>
                                <p>Date: {item.date}</p>
                            </>
                        )}
                        {type === "appointment" && (
                            <p>
                                Status:{" "}
                                <span className={`px-2 py-1 rounded-full text-white ${item.status === "Pending" ? "bg-yellow-500" : "bg-green-500"}`}>
                                    {item.status}
                                </span>
                            </p>
                        )}
                        {type === "lab" && (
                            <p>
                                Status:{" "}
                                <span className={`px-2 py-1 rounded-full text-white ${item.status === "Pending" ? "bg-yellow-500" : "bg-green-500"}`}>
                                    {item.status}
                                </span>
                            </p>
                        )}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <button
                            className="flex-1 bg-green-500 text-white px-3 py-2 rounded-lg"
                            onClick={() => onView(item, type)}
                        >
                            View
                        </button>
                        {type === "patient" && onAddPrescription && (
                            <button
                                className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg"
                                onClick={() => onAddPrescription(item)}
                            >
                                Add Prescription
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
