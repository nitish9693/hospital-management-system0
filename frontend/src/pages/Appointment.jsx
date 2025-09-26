import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const loggedInUser = { role: "admin", id: 1 };
const formatDate = (date) => new Date(date).toISOString().split("T")[0];
const dummyApi = "https://jsonplaceholder.typicode.com/posts";

export default function AppointmentsPage() {
    const [appointments, setAppointments] = useState([]);
    const [filter, setFilter] = useState("all");
    const navigate = useNavigate();

    const today = formatDate(new Date());
    const tomorrow = formatDate(new Date(Date.now() + 86400000));

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get(dummyApi);
                const apiData = res.data.slice(0, 3).map((item, index) => ({
                    id: item.id,
                    patient: `API Patient ${index + 1}`,
                    doctor: `API Doctor ${index + 1}`,
                    date: formatDate(new Date(Date.now() + index * 86400000)),
                    notes: item.title,
                }));

                const localDummy = [
                    { id: 101, patient: "Ravi", doctor: "Dr. Sharma", date: formatDate(new Date()), notes: "Fever & Cough" },
                    { id: 102, patient: "Neha", doctor: "Dr. Singh", date: formatDate(new Date(Date.now() + 86400000)), notes: "Headache" },
                    { id: 103, patient: "Amit", doctor: "Dr. Verma", date: "2025-09-15", notes: "Diabetes Checkup" },
                ];

                setAppointments([...localDummy, ...apiData]);
            } catch (err) {
                console.error("Error fetching appointments", err);
            }
        };

        fetchAppointments();
    }, []);

    const filteredAppointments = appointments.filter((a) => {
        if (filter === "today") return a.date === today;
        if (filter === "tomorrow") return a.date === tomorrow;
        if (filter === "upcoming") return a.date > tomorrow;
        return true;
    });

    const handleDelete = (id) => {
        if (loggedInUser.role !== "admin") return alert("Only admin can delete appointments");
        setAppointments(appointments.filter((a) => a.id !== id));
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Appointments</h2>
                <div className="flex gap-2">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border px-3 py-2 rounded"
                    >
                        <option value="all">All</option>
                        <option value="today">Today</option>
                        <option value="tomorrow">Tomorrow</option>
                        <option value="upcoming">Upcoming</option>
                    </select>
                    <button
                        onClick={() => navigate("/appointment-form")}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        + New Appointment
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto shadow-md rounded-lg">
                <table className="w-full bg-white">
                    <thead className="bg-blue-600 text-white">
                        <tr>
                            <th className="py-2 px-4 text-left">ID</th>
                            <th className="py-2 px-4 text-left">Patient</th>
                            <th className="py-2 px-4 text-left">Doctor</th>
                            <th className="py-2 px-4 text-left">Date</th>
                            <th className="py-2 px-4 text-left">Notes</th>
                            <th className="py-2 px-4 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.length > 0 ? (
                            filteredAppointments.map((a) => (
                                <tr key={a.id} className="border-b hover:bg-gray-100">
                                    <td className="py-2 px-4">{a.id}</td>
                                    <td className="py-2 px-4">{a.patient}</td>
                                    <td className="py-2 px-4">{a.doctor}</td>
                                    <td className="py-2 px-4">{a.date}</td>
                                    <td className="py-2 px-4">{a.notes}</td>
                                    <td className="py-2 px-4 flex gap-2">
                                        <button
                                            className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                                            onClick={() => navigate(`/appointment-form/${a.id}`)}
                                        >
                                            Edit
                                        </button>
                                        {loggedInUser.role === "admin" && (
                                            <button
                                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                                onClick={() => handleDelete(a.id)}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center py-4 text-gray-500">
                                    No appointments found for this filter
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
