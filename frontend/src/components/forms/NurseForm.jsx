import { useState } from "react";
import axios from "axios";

function NurseForm() {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        email: "",
        address: "",
        experience: "",
        joiningDate: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:5000/api/nurses", // Replace with your API
                formData
            );
            alert("Nurse registered successfully!");
            console.log("Saved Data:", response.data);

            // Reset form
            setFormData({
                name: "",
                age: "",
                gender: "",
                phone: "",
                email: "",
                address: "",
                experience: "",
                joiningDate: "",
            });
        } catch (error) {
            console.error("Error saving nurse:", error);
            alert("Failed to register nurse!");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-semibold mb-6">Nurse Registration Form</h2>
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
                        name="joiningDate"
                        value={formData.joiningDate}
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
                    <input
                        type="number"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        placeholder="Experience (years)"
                        required
                        className="p-2 border rounded w-full"
                    />

                    <div className="flex flex-col">
                        <label
                            htmlFor="image"
                            className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer text-center hover:bg-blue-600 transition"
                        >
                            Upload Image
                        </label>
                        <input
                            type="file"
                            name="image"
                            id="image"
                            accept=".jpeg,.jpg,.png"
                            onChange={handleChange}
                            className="hidden"
                        />
                        {formData.image && (
                            <span className="mt-2 text-gray-700">
                                Selected file: {formData.image.name}
                            </span>
                        )}
                    </div>
                </div>

                <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Address"
                    className="p-2 border rounded w-full"
                />

                <button
                    type="submit"
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                    Register Nurse
                </button>
            </form>
        </div>
    );
}

export default NurseForm;
