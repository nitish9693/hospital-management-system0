import { useState } from "react";
import axios from "axios";

export default function PrescriptionForm({ patients = [] }) {
    const [selectedPatient, setSelectedPatient] = useState("");
    const [doctorName, setDoctorName] = useState("");
    const [medicines, setMedicines] = useState([
        { name: "", dose: "", frequency: "", duration: "" }
    ]);
    const [notes, setNotes] = useState("");

    const addMedicine = () =>
        setMedicines([...medicines, { name: "", dose: "", frequency: "", duration: "" }]);

    const handleMedicineChange = (index, field, value) => {
        const newMeds = [...medicines];
        newMeds[index][field] = value;
        setMedicines(newMeds);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const patient = patients.find((p) => p.id === selectedPatient);

            if (!patient) {
                alert("Please select a valid patient");
                return;
            }

            await axios.post("http://localhost:5000/api/prescriptions", {
                patientId: patient.id,
                patientName: patient.name,
                doctorName,
                medicines,
                notes
            });

            alert("Prescription saved!");
            setSelectedPatient("");
            setDoctorName("");
            setMedicines([{ name: "", dose: "", frequency: "", duration: "" }]);
            setNotes("");
        } catch (err) {
            console.error("Error saving prescription:", err);
            alert("Failed to save prescription.");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-semibold mb-4">Write Prescription</h2>
            <form onSubmit={handleSubmit}>
                {/* Patient Dropdown */}
                <div className="mb-4">
                    <label className="block mb-1">Select Patient</label>
                    <select
                        value={selectedPatient}
                        onChange={(e) => setSelectedPatient(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                    >
                        <option value="">--Select Patient--</option>
                        {patients.length > 0 ? (
                            patients.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.name}
                                </option>
                            ))
                        ) : (
                            <option disabled>No patients available</option>
                        )}
                    </select>
                </div>

                {/* Doctor Name */}
                <div className="mb-4">
                    <label className="block mb-1">Doctor Name</label>
                    <input
                        type="text"
                        value={doctorName}
                        onChange={(e) => setDoctorName(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>

                {/* Medicines Section */}
                <div className="mb-4">
                    <label className="block mb-1">Medicines</label>
                    {medicines.map((med, index) => (
                        <div key={index} className="grid grid-cols-4 gap-2 mb-2">
                            <input
                                type="text"
                                placeholder="Medicine Name"
                                value={med.name}
                                onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                                className="p-2 border rounded"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Dose"
                                value={med.dose}
                                onChange={(e) => handleMedicineChange(index, "dose", e.target.value)}
                                className="p-2 border rounded"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Frequency"
                                value={med.frequency}
                                onChange={(e) => handleMedicineChange(index, "frequency", e.target.value)}
                                className="p-2 border rounded"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Duration"
                                value={med.duration}
                                onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                                className="p-2 border rounded"
                                required
                            />
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addMedicine}
                        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
                    >
                        Add Medicine
                    </button>
                </div>

                {/* Notes */}
                <div className="mb-4">
                    <label className="block mb-1">Notes</label>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                </div>

                <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">
                    Save Prescription
                </button>
            </form>
        </div>
    );
}
