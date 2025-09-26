import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function PrescriptionPage() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const patientId = queryParams.get("patientId");

    const [prescriptions, setPrescriptions] = useState([]);
    const [patientName, setPatientName] = useState("");

    useEffect(() => {
        const fetchPrescriptions = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/prescriptions?patientId=${patientId}`);
                setPrescriptions(res.data);


                const pRes = await axios.get(`http://localhost:5000/api/patients/${patientId}`);
                setPatientName(pRes.data.name);
            } catch (err) {
                console.error("Error fetching data from API:", err);
            }
        };

        if (patientId) fetchPrescriptions();
    }, [patientId]);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">
                    Prescriptions for {patientName || "Patient"}
                </h1>
            </header>

            {prescriptions.length === 0 ? (
                <p>No prescriptions found.</p>
            ) : (
                <div className="space-y-4">
                    {prescriptions.map((presc) => (
                        <div key={presc.id} className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
                            <h3 className="text-lg font-semibold">{presc.medicine}</h3>
                            <p>ID: {presc.id}</p>
                            <p>Dose: {presc.dose}</p>
                            <p>Frequency: {presc.frequency}</p>
                            <p>Duration: {presc.duration}</p>
                            <p>Date: {presc.date}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
