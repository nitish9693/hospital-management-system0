import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import axios from "axios";

export default function ReceptionistDashboard() {
    const [activeTab, setActiveTab] = useState("doctors");

    // Data states
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [labReports, setLabReports] = useState([]);
    const [medicineReports, setMedicineReports] = useState([]);

    // Search states
    const [doctorSearch, setDoctorSearch] = useState("");
    const [patientSearch, setPatientSearch] = useState("");
    const [appointmentSearch, setAppointmentSearch] = useState("");
    const [labSearch, setLabSearch] = useState("");
    const [medicineSearch, setMedicineSearch] = useState("");

    // Form states
    const [patientForm, setPatientForm] = useState({ name: "", age: "", phone: "" });
    const [appointmentForm, setAppointmentForm] = useState({ patient: "", doctor: "", date: "" });
    const [doctorForm, setDoctorForm] = useState({ name: "", specialty: "" });
    const [editingDoctor, setEditingDoctor] = useState(null); // null = add, object = edit

    // Fetch data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [doctorRes, patientRes, appointmentRes, labRes, medicineRes] = await Promise.all([
                    axios.get("http://localhost:5000/api/doctors"),
                    axios.get("http://localhost:5000/api/patients"),
                    axios.get("http://localhost:5000/api/appointments"),
                    axios.get("http://localhost:5000/api/labs"),
                    axios.get("http://localhost:5000/api/medicines"),
                ]);

                setDoctors(doctorRes.data);
                setPatients(patientRes.data);
                setAppointments(appointmentRes.data);
                setLabReports(labRes.data);
                setMedicineReports(medicineRes.data);
            } catch (err) {
                console.error("Error fetching data", err);
            }
        };
        fetchData();
    }, []);

    // Delete functions
    const deleteItem = async (type, id) => {
        try {
            await axios.delete(`http://localhost:5000/api/${type}/${id}`);
            switch (type) {
                case "doctors": setDoctors(doctors.filter(d => d.id !== id)); break;
                case "patients": setPatients(patients.filter(p => p.id !== id)); break;
                case "appointments": setAppointments(appointments.filter(a => a.id !== id)); break;
                case "labs": setLabReports(labReports.filter(l => l.id !== id)); break;
                case "medicines": setMedicineReports(medicineReports.filter(m => m.id !== id)); break;
            }
        } catch (err) {
            console.error(`Error deleting ${type}`, err);
        }
    };

    // Add/Edit Doctor
    const handleDoctorSubmit = async (e) => {
        e.preventDefault();
        if (!doctorForm.name || !doctorForm.specialty) return;

        try {
            if (editingDoctor) {
                const res = await axios.put(`http://localhost:5000/api/doctors/${editingDoctor.id}`, doctorForm);
                setDoctors(doctors.map(d => (d.id === editingDoctor.id ? res.data : d)));
                setEditingDoctor(null);
            } else {
                const res = await axios.post("http://localhost:5000/api/doctors", doctorForm);
                setDoctors([...doctors, res.data]);
            }
            setDoctorForm({ name: "", specialty: "" });
            setActiveTab("doctors");
        } catch (err) {
            console.error("Error adding/editing doctor", err);
        }
    };

    // Add Patient
    const handlePatientSubmit = async (e) => {
        e.preventDefault();
        if (!patientForm.name || !patientForm.age) return;
        try {
            const res = await axios.post("http://localhost:5000/api/patients", patientForm);
            setPatients([...patients, res.data]);
            setPatientForm({ name: "", age: "", phone: "" });
            setActiveTab("patients");
        } catch (err) {
            console.error("Error adding patient", err);
        }
    };

    // Add Appointment
    const handleAppointmentSubmit = async (e) => {
        e.preventDefault();
        if (!appointmentForm.patient || !appointmentForm.doctor || !appointmentForm.date) return;
        try {
            const res = await axios.post("http://localhost:5000/api/appointments", appointmentForm);
            setAppointments([...appointments, res.data]);
            setAppointmentForm({ patient: "", doctor: "", date: "" });
            setActiveTab("appointments");
        } catch (err) {
            console.error("Error adding appointment", err);
        }
    };

    // Menu
    const menu = [
        { key: "doctors", label: "Doctor List" },
        { key: "patients", label: "Patient List" },
        { key: "appointments", label: "Appointment List" },
        { key: "doctorForm", label: editingDoctor ? "Edit Doctor" : "Add Doctor" },
        { key: "patientForm", label: "Patient Form" },
        { key: "appointmentForm", label: "Appointment Form" },
        { key: "labReports", label: "Lab Reports" },
        { key: "medicineReports", label: "Medicine Reports" },
    ];

    // Render content
    const renderContent = () => {
        switch (activeTab) {
            case "doctors":
                return (
                    <div>
                        <div className="mb-4 flex gap-2">
                            <button
                                onClick={() => { setEditingDoctor(null); setDoctorForm({ name: "", specialty: "" }); setActiveTab("doctorForm"); }}
                                className="bg-green-500 text-white px-3 py-1 rounded"
                            >
                                Add Doctor
                            </button>
                        </div>
                        <TableComponent
                            data={doctors}
                            search={doctorSearch}
                            setSearch={setDoctorSearch}
                            columns={["ID", "Name", "Specialty"]}
                            filterFields={["id", "name"]}
                            deleteAction={(id) => deleteItem("doctors", id)}
                            editAction={(doctor) => { setEditingDoctor(doctor); setDoctorForm({ name: doctor.name, specialty: doctor.specialty }); setActiveTab("doctorForm"); }}
                        />
                    </div>
                );

            case "patients":
                return (
                    <TableComponent
                        data={patients}
                        search={patientSearch}
                        setSearch={setPatientSearch}
                        columns={["ID", "Name", "Age", "Phone"]}
                        filterFields={["id", "name"]}
                        deleteAction={(id) => deleteItem("patients", id)}
                    />
                );

            case "appointments":
                return (
                    <TableComponent
                        data={appointments}
                        search={appointmentSearch}
                        setSearch={setAppointmentSearch}
                        columns={["ID", "Patient", "Doctor", "Date"]}
                        filterFields={["id", "patient", "doctor"]}
                        deleteAction={(id) => deleteItem("appointments", id)}
                    />
                );

            case "labReports":
                return (
                    <TableComponent
                        data={labReports}
                        search={labSearch}
                        setSearch={setLabSearch}
                        columns={["ID", "Patient", "Test Name", "Result"]}
                        filterFields={["id", "patient"]}
                        deleteAction={(id) => deleteItem("labs", id)}
                    />
                );

            case "medicineReports":
                return (
                    <TableComponent
                        data={medicineReports}
                        search={medicineSearch}
                        setSearch={setMedicineSearch}
                        columns={["ID", "Patient", "Medicine Name", "Dosage"]}
                        filterFields={["id", "patient"]}
                        deleteAction={(id) => deleteItem("medicines", id)}
                    />
                );

            case "doctorForm":
                return (
                    <FormComponent
                        form={doctorForm}
                        setForm={setDoctorForm}
                        handleSubmit={handleDoctorSubmit}
                        fields={["name", "specialty"]}
                        title={editingDoctor ? "Edit Doctor" : "Add Doctor"}
                    />
                );

            case "patientForm":
                return (
                    <FormComponent
                        form={patientForm}
                        setForm={setPatientForm}
                        handleSubmit={handlePatientSubmit}
                        fields={["name", "age", "phone"]}
                        title="Add Patient"
                    />
                );

            case "appointmentForm":
                return (
                    <FormComponent
                        form={appointmentForm}
                        setForm={setAppointmentForm}
                        handleSubmit={handleAppointmentSubmit}
                        fields={["patient", "doctor", "date"]}
                        title="Add Appointment"
                    />
                );

            default:
                return null;
        }
    };

    return (
        <Layout>
            <div className="min-h-screen bg-gray-100 p-6">
                {/* Menu */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-6">
                    {menu.map((item) => (
                        <button
                            key={item.key}
                            onClick={() => setActiveTab(item.key)}
                            className={`px-4 py-2 rounded shadow text-sm font-semibold ${activeTab === item.key ? "bg-blue-500 text-white" : "bg-white hover:bg-gray-200"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="bg-white rounded shadow p-4">{renderContent()}</div>
            </div>
        </Layout>
    );
}

// Reusable Table component
const TableComponent = ({ data, search, setSearch, columns, filterFields, deleteAction, editAction }) => (
    <div>
        <h2 className="text-xl font-bold mb-4">{columns[0]} List</h2>
        <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded mb-4 w-full"
        />
        <table className="w-full border">
            <thead>
                <tr className="bg-gray-100">
                    {columns.map((col, i) => (
                        <th key={i} className="p-2 border">{col}</th>
                    ))}
                    <th className="p-2 border">Actions</th>
                </tr>
            </thead>
            <tbody>
                {data
                    .filter((item) =>
                        search
                            ? filterFields.some((field) =>
                                item[field].toString().toLowerCase().includes(search.toLowerCase())
                            )
                            : true
                    )
                    .map((item) => (
                        <tr key={item.id}>
                            {columns.map((col, i) => (
                                <td key={i} className="p-2 border">{item[filterFields[i]] || item[Object.keys(item)[i]]}</td>
                            ))}
                            <td className="p-2 border flex gap-2">
                                {editAction && (
                                    <button
                                        onClick={() => editAction(item)}
                                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                                    >
                                        Edit
                                    </button>
                                )}
                                <button
                                    onClick={() => deleteAction(item.id)}
                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
            </tbody>
        </table>
    </div>
);

// Reusable Form component
const FormComponent = ({ form, setForm, handleSubmit, fields, title }) => (
    <div>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
                <input
                    key={field}
                    type={field === "age" || field === "date" ? "number" : "text"}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="border p-2 rounded w-full"
                />
            ))}
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Submit
            </button>
        </form>
    </div>
);
