import { useLocation, useParams } from "react-router-dom";
import { useState } from "react";

export default function PatientProfile() {
    const { id } = useParams();
    const location = useLocation();
    const patient = location.state?.patient;

    const fallbackPatient = {
        name: "",
        age: "",
        gender: "",
        contact: "",
        bloodGroup: "",
        allergies: "",
        medicalHistory: "No medical history available",
        appointments: [],
        prescriptions: [],
    };

    const [profile] = useState(patient || fallbackPatient);

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">
                Patient Profile: {profile.name}
            </h1>

            <section className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <p><strong>Age:</strong> {profile.age}</p>
                    <p><strong>Gender:</strong> {profile.gender}</p>
                    <p><strong>Contact:</strong> {profile.contact}</p>
                    <p><strong>Blood Group:</strong> {profile.bloodGroup}</p>
                    <p><strong>Allergies:</strong> {profile.allergies}</p>
                </div>
            </section>

            <section className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-2xl font-semibold mb-4">Medical History</h2>
                <p>{profile.medicalHistory}</p>
            </section>

            <section className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-2xl font-semibold mb-4">Appointments</h2>
                {profile.appointments.length > 0 ? (
                    <table className="min-w-full border border-gray-300">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-2 text-left">Date</th>
                                <th className="border p-2 text-left">Doctor</th>
                                <th className="border p-2 text-left">Reason</th>
                            </tr>
                        </thead>
                        <tbody>
                            {profile.appointments.map((appt, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                    <td className="border p-2">{appt.date}</td>
                                    <td className="border p-2">{appt.doctorName}</td>
                                    <td className="border p-2">{appt.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="text-gray-500">No appointments available</p>
                )}
            </section>

            <section className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-2xl font-semibold mb-4">Prescriptions</h2>
                {profile.prescriptions.length > 0 ? (
                    <table className="min-w-full border border-gray-300">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-2 text-left">Date</th>
                                <th className="border p-2 text-left">Medicine</th>
                                <th className="border p-2 text-left">Dosage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {profile.prescriptions.map((pres, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                    <td className="border p-2">{pres.date}</td>
                                    <td className="border p-2">{pres.medicine}</td>
                                    <td className="border p-2">{pres.dosage}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="text-gray-500">No prescriptions available</p>
                )}
            </section>
        </div>
    );
}
