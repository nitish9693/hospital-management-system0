import { useState, useEffect } from "react";
import axios from "axios";

const dummyApi = "https://jsonplaceholder.typicode.com/posts";

function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [formData, setFormData] = useState({ patient: "", doctor: "", date: "" });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredAppointments, setFilteredAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get(dummyApi);
                const data = res.data.slice(0, 10).map((item, index) => ({
                    id: item.id,
                    patient: `Patient ${index + 1}`,
                    doctor: `Doctor ${index + 1}`,
                    date: `2025-09-${(index + 1).toString().padStart(2, "0")}`,
                }));
                setAppointments(data);
                setFilteredAppointments(data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchAppointments();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const { patient, doctor, date } = formData;
        if (!patient || !doctor || !date) return alert("All fields are required");

        if (editingId) {
            const updated = appointments.map((a) =>
                a.id === editingId ? { ...a, ...formData } : a
            );
            setAppointments(updated);
            setFilteredAppointments(updated);
            setEditingId(null);
        } else {
            const newAppointment = {
                id: Date.now(),
                ...formData,
            };
            const updated = [...appointments, newAppointment];
            setAppointments(updated);
            setFilteredAppointments(updated);
        }

        setFormData({ patient: "", doctor: "", date: "" });
    };

    const handleEdit = (a) => {
        setEditingId(a.id);
        setFormData({ patient: a.patient, doctor: a.doctor, date: a.date });
    };

    const handleDelete = (id) => {
        const updated = appointments.filter((a) => a.id !== id);
        setAppointments(updated);
        setFilteredAppointments(updated);
        if (editingId === id) {
            setEditingId(null);
            setFormData({ patient: "", doctor: "", date: "" });
        }
    };

    const handleSearch = () => {
        const term = searchTerm.toLowerCase();
        const filtered = appointments.filter(
            (a) =>
                a.patient.toLowerCase().includes(term) ||
                a.doctor.toLowerCase().includes(term) ||
                a.date.includes(term)
        );
        setFilteredAppointments(filtered);
    };

    const resetForm = () => {
        setFormData({ patient: "", doctor: "", date: "" });
        setEditingId(null);
    };

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Appointment Management</h2>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Patient"
                    value={formData.patient}
                    onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                    className="p-2 border rounded"
                />
                <input
                    type="text"
                    placeholder="Doctor"
                    value={formData.doctor}
                    onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                    className="p-2 border rounded"
                />
                <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="p-2 border rounded"
                />
                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        {editingId ? "Update" : "Add"}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="flex flex-col md:flex-row gap-3 mb-4 justify-between items-center">
                <div className="flex w-full md:w-1/2 gap-2">
                    <input
                        type="text"
                        placeholder="Search by patient, doctor or date"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-grow px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Search
                    </button>
                </div>
                <span className="text-sm text-gray-600">
                    Showing {filteredAppointments.length} of {appointments.length}
                </span>
            </div>

            <div className="overflow-x-auto shadow rounded-lg">
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-red-600 text-white">
                        <tr>
                            <th className="px-4 py-2">ID</th>
                            <th className="px-4 py-2">Patient</th>
                            <th className="px-4 py-2">Doctor</th>
                            <th className="px-4 py-2">Date</th>
                            <th className="px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.map((a) => (
                            <tr key={a.id} className="border-b hover:bg-gray-50">
                                <td className="px-4 py-2">{a.id}</td>
                                <td className="px-4 py-2">{a.patient}</td>
                                <td className="px-4 py-2">{a.doctor}</td>
                                <td className="px-4 py-2">{a.date}</td>
                                <td className="px-4 py-2 flex gap-2">
                                    <button
                                        onClick={() => handleEdit(a)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(a.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredAppointments.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-4 text-gray-500">
                                    No appointments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Appointments;
