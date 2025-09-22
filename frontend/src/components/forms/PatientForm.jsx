import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function PatientForm() {
    const navigate = useNavigate(); // initialize navigate

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        email: "",
        address: "",
        medicalHistory: "",
        emergencyContact: "",
        registrationDate: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/api/patients",
                formData
            );
            alert("Patient registered successfully!");
            console.log("Saved Data:", response.data);

            // Clear form
            setFormData({
                name: "",
                age: "",
                gender: "",
                phone: "",
                email: "",
                address: "",
                medicalHistory: "",
                emergencyContact: "",
                registrationDate: "",
            });

            // Navigate to patient records page
            navigate("/doctor"); // replace "/patients" with your actual route
        } catch (error) {
            console.error("Error saving patient:", error);
            alert("Failed to register patient!");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-semibold mb-6">Patient Registration Form</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="p-2 border rounded w-full"
                    />
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Age"
                        required
                        className="p-2 border rounded w-full"
                    />
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        className="p-2 border rounded w-full"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <input
                        type="date"
                        name="registrationDate"
                        value={formData.registrationDate}
                        onChange={handleChange}
                        required
                        className="p-2 border rounded w-full"
                    />
                    <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        required
                        className="p-2 border rounded w-full"
                    />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className="p-2 border rounded w-full"
                    />
                </div>

                <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Address"
                    className="p-2 border rounded w-full"
                />
                <textarea
                    name="medicalHistory"
                    value={formData.medicalHistory}
                    onChange={handleChange}
                    placeholder="Medical History"
                    className="p-2 border rounded w-full"
                />
                <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    placeholder="Emergency Contact"
                    className="p-2 border rounded w-full"
                />

                <button
                    type="submit"
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                    Register Patient
                </button>
            </form>
        </div>
    );
}

export default PatientForm;
