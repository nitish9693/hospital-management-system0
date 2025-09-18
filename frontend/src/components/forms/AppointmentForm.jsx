import { useState, useEffect } from "react";
import axios from "axios";

function AppointmentForm() {
    const [formData, setFormData] = useState({
        patientId: "",
        doctorId: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
    });

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const patientsRes = await axios.get("http://localhost:5000/api/patients");
                setPatients(patientsRes.data);

                const doctorsRes = await axios.get("http://localhost:5000/api/doctors");
                setDoctors(doctorsRes.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/appointments", formData);
            alert("Appointment scheduled successfully!");
            console.log("Saved Appointment:", res.data);

            setFormData({
                patientId: "",
                doctorId: "",
                appointmentDate: "",
                appointmentTime: "",
                reason: "",
            });
        } catch (error) {
            console.error("Error saving appointment:", error);
            alert("Failed to schedule appointment!");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-semibold mb-6">Schedule Appointment</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                        name="patientId"
                        value={formData.patientId}
                        onChange={handleChange}
                        required
                        className="p-2 border rounded w-full"
                    >
                        <option value="">Select Patient</option>
                        {patients.map((p) => (
                            <option key={p._id} value={p._id}>
                                {p.name}
                            </option>
                        ))}
                    </select>

                    <select
                        name="doctorId"
                        value={formData.doctorId}
                        onChange={handleChange}
                        required
                        className="p-2 border rounded w-full"
                    >
                        <option value="">Select Doctor</option>
                        {doctors.map((d) => (
                            <option key={d._id} value={d._id}>
                                {d.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="date"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                        required
                        className="p-2 border rounded w-full"
                    />

                    <input
                        type="time"
                        name="appointmentTime"
                        value={formData.appointmentTime}
                        onChange={handleChange}
                        required
                        className="p-2 border rounded w-full"
                    />
                </div>

                <textarea
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Reason for Appointment"
                    className="p-2 border rounded w-full"
                />

                <button
                    type="submit"
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                    Schedule Appointment
                </button>
            </form>
        </div>
    );
}

export default AppointmentForm;
