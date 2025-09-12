// src/pages/patient/PatientProfile.js
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import axios from "axios";

// Dummy API URLs
const patientApi = "https://jsonplaceholder.typicode.com/users";
const appointmentsApi = "https://jsonplaceholder.typicode.com/posts";
const labReportsApi = "https://jsonplaceholder.typicode.com/comments";
const prescriptionsApi = "https://jsonplaceholder.typicode.com/todos";

export default function PatientProfile() {
    const { id } = useParams();
    const [patient, setPatient] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [labReports, setLabReports] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);

    useEffect(() => {
        // Fetch patient details
        const fetchPatient = async () => {
            try {
                const res = await axios.get(`${patientApi}/${id}`);
                setPatient({
                    id: res.data.id,
                    name: res.data.name,
                    age: 30,
                    gender: "Male",
                    contact: "9876543210",
                    address: res.data.address?.street || "Unknown",
                });
            } catch (err) {
                console.error(err);
            }
        };

        // Fetch appointments
        const fetchAppointments = async () => {
            try {
                const res = await axios.get(appointmentsApi);
                const data = res.data.slice(0, 5).map((item) => ({
                    id: item.id,
                    doctor: `Dr. ${item.title.split(" ")[0]}`,
                    date: `2025-09-${item.id}`,
                    notes: item.body,
                }));
                setAppointments(data);
            } catch (err) {
                console.error(err);
            }
        };

        // Fetch lab reports
        const fetchLabReports = async () => {
            try {
                const res = await axios.get(labReportsApi);
                const data = res.data.slice(0, 3).map((item) => ({
                    id: item.id,
                    test: `Test ${item.id}`,
                    result: item.body.substring(0, 20),
                    status: "Pending",
                }));
                setLabReports(data);
            } catch (err) {
                console.error(err);
            }
        };

        // Fetch prescriptions
        const fetchPrescriptions = async () => {
            try {
                const res = await axios.get(prescriptionsApi);
                const data = res.data.slice(0, 3).map((item) => ({
                    id: item.id,
                    medicine: `Medicine ${item.id}`,
                    dosage: "1 tablet daily",
                    duration: "5 days",
                }));
                setPrescriptions(data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchPatient();
        fetchAppointments();
        fetchLabReports();
        fetchPrescriptions();
    }, [id]);

    if (!patient) return <Layout><p className="p-6">Loading patient...</p></Layout>;

    return (
        <Layout>
            <div className="max-w-6xl mx-auto p-6 space-y-8">
                {/* Patient Info */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-3xl font-bold mb-4">{patient.name}</h2>
                    <p><strong>Age:</strong> {patient.age}</p>
                    <p><strong>Gender:</strong> {patient.gender}</p>
                    <p><strong>Contact:</strong> {patient.contact}</p>
                    <p><strong>Address:</strong> {patient.address}</p>
                </div>

                {/* Appointments */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-semibold mb-4">Appointments</h3>
                    <ul className="space-y-2">
                        {appointments.map((appt) => (
                            <li key={appt.id} className="border-b py-2">
                                <p><strong>Doctor:</strong> {appt.doctor}</p>
                                <p><strong>Date:</strong> {appt.date}</p>
                                <p><strong>Notes:</strong> {appt.notes}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Lab Reports */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-semibold mb-4">Lab Reports</h3>
                    <ul className="space-y-2">
                        {labReports.map((lab) => (
                            <li key={lab.id} className="border-b py-2">
                                <p><strong>Test:</strong> {lab.test}</p>
                                <p><strong>Result:</strong> {lab.result}</p>
                                <p><strong>Status:</strong> {lab.status}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Prescriptions */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-semibold mb-4">Prescriptions</h3>
                    <ul className="space-y-2">
                        {prescriptions.map((presc) => (
                            <li key={presc.id} className="border-b py-2">
                                <p><strong>Medicine:</strong> {presc.medicine}</p>
                                <p><strong>Dosage:</strong> {presc.dosage}</p>
                                <p><strong>Duration:</strong> {presc.duration}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Layout>
    );
}
