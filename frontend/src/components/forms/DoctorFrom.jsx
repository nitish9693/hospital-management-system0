import { useState } from "react";
import axios from "axios";

function DoctorForm() {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        email: "",
        address: "",
        specialization: "",
        experience: "",
        joiningDate: "",
        image: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "image") {
            setFormData({ ...formData, image: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            for (const key in formData) {
                data.append(key, formData[key]);
            }

            const response = await axios.post(
                "http://localhost:5000/api/doctors",
                data,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            alert("Doctor registered successfully!");
            console.log("Saved Data:", response.data);

            // Reset form
            setFormData({
                name: "",
                age: "",
                gender: "",
                phone: "",
                email: "",
                address: "",
                specialization: "",
                experience: "",
                joiningDate: "",
                image: null,
            });
        } catch (error) {
            console.error("Error saving doctor:", error);
            alert("Failed to register doctor!");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-semibold mb-6">Doctor Registration Form</h2>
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
                        type="text"
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        placeholder="Specialization"
                        required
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
                    Register Doctor
                </button>
            </form>
        </div>
    );
}

export default DoctorForm;
