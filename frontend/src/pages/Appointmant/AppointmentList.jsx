// src/components/Appointments.js
import { useState, useEffect } from "react";
import axios from "axios";

// Dummy logged-in user role (can be 'admin', 'doctor', 'patient')
const loggedInUser = { role: "admin", id: 1 };

const dummyApi = "https://jsonplaceholder.typicode.com/posts"; // Dummy API

export default function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [formData, setFormData] = useState({ patient: "", doctor: "", date: "" });
    const [editingId, setEditingId] = useState(null);

    // Fetch appointments
    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get(dummyApi);
                // Using first 5 dummy posts as appointments
                const data = res.data.slice(0, 5).map((item, index) => ({
                    id: item.id,
                    patient: `Patient ${index + 1}`,
                    doctor: `Doctor ${index + 1}`,
                    date: `2025-09-1${index + 1}`,
                }));
                setAppointments(data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchAppointments();
    }, []);

    // Create or update appointment
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.patient || !formData.doctor || !formData.date) return alert("All fields required");

        if (editingId) {
            // Update
            const updatedAppointments = appointments.map((a) =>
                a.id === editingId ? { ...a, ...formData } : a
            );
            setAppointments(updatedAppointments);
            setEditingId(null);
        } else {
            // Create
            const newAppointment = {
                id: appointments.length + 1,
                ...formData,
            };
            setAppointments([...appointments, newAppointment]);
        }

        setFormData({ patient: "", doctor: "", date: "" });
    };

    // Edit appointment
    const handleEdit = (appointment) => {
        if (loggedInUser.role === "patient") return alert("Patients cannot edit appointments");
        if (loggedInUser.role === "doctor" && appointment.doctor !== `Doctor ${loggedInUser.id}`) {
            return alert("Doctors can only edit their own appointments");
        }
        setEditingId(appointment.id);
        setFormData({ patient: appointment.patient, doctor: appointment.doctor, date: appointment.date });
    };

    // Delete appointment
    const handleDelete = (id) => {
        if (loggedInUser.role !== "admin") return alert("Only admin can delete appointments");
        setAppointments(appointments.filter((a) => a.id !== id));
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Appointments</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
                <input
                    placeholder="Patient Name"
                    value={formData.patient}
                    onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                />
                <input
                    placeholder="Doctor Name"
                    value={formData.doctor}
                    onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                />
                <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
                <button type="submit">{editingId ? "Update" : "Add"} Appointment</button>
            </form>

            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map((appointment) => (
                        <tr key={appointment.id}>
                            <td>{appointment.id}</td>
                            <td>{appointment.patient}</td>
                            <td>{appointment.doctor}</td>
                            <td>{appointment.date}</td>
                            <td>
                                <button onClick={() => handleEdit(appointment)}>Edit</button>
                                {loggedInUser.role === "admin" && (
                                    <button onClick={() => handleDelete(appointment.id)}>Delete</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
