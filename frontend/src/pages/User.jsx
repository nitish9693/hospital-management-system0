import { useState } from "react";
import { FaUserShield, FaUserMd, FaHospital, FaCog } from "react-icons/fa";
import axios from "axios";

// Simulating logged in user (replace with your auth logic)
const loggedInUser = {
    role: "admin", // change to "doctor" to test doctor profile
    name: "Dr. John Doe",
    email: "johndoe@example.com",
    hospital: "City Hospital",
    specialization: "Cardiologist"
};

export default function UserProfile() {
    const [user, setUser] = useState(loggedInUser);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState(user);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            // Replace with your API endpoint
            const response = await axios.put(
                "YOUR_API_ENDPOINT",
                formData
            );

            if (response.status === 200) {
                setUser(formData);
                setMessage("Profile updated successfully!");
                setEditMode(false);
            } else {
                setMessage("Failed to update profile.");
            }
        } catch (error) {
            console.error(error);
            setMessage("Error updating profile.");
        }
        setLoading(false);
        setTimeout(() => setMessage(""), 3000);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-16 px-6 flex flex-col items-center">
            <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8 border border-gray-100">
                {/* Profile Header */}
                <div className="text-center mb-10">
                    {user.role === "admin" ? (
                        <FaUserShield className="text-rose-600 text-6xl mx-auto mb-4" />
                    ) : (
                        <FaUserMd className="text-rose-600 text-6xl mx-auto mb-4" />
                    )}
                    <h2 className="text-3xl font-bold text-gray-800">
                        {user.role === "admin" ? "Admin Profile" : "Doctor Profile"}
                    </h2>
                    <p className="text-gray-600 mt-2">{user.email}</p>
                </div>

                {/* Profile Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-700">Name</h3>
                        {editMode ? (
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border p-2 rounded mt-1"
                            />
                        ) : (
                            <p className="text-gray-600">{user.name}</p>
                        )}
                    </div>

                    {user.role === "doctor" && (
                        <>
                            <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
                                <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                                    <FaHospital /> Hospital
                                </h3>
                                {editMode ? (
                                    <input
                                        type="text"
                                        name="hospital"
                                        value={formData.hospital}
                                        onChange={handleChange}
                                        className="w-full border p-2 rounded mt-1"
                                    />
                                ) : (
                                    <p className="text-gray-600">{user.hospital}</p>
                                )}
                            </div>
                            <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
                                <h3 className="text-lg font-semibold text-gray-700">
                                    Specialization
                                </h3>
                                {editMode ? (
                                    <input
                                        type="text"
                                        name="specialization"
                                        value={formData.specialization}
                                        onChange={handleChange}
                                        className="w-full border p-2 rounded mt-1"
                                    />
                                ) : (
                                    <p className="text-gray-600">{user.specialization}</p>
                                )}
                            </div>
                        </>
                    )}

                    {user.role === "admin" && (
                        <div className="p-4 border rounded-lg bg-gray-50 shadow-sm col-span-2">
                            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                                <FaCog /> Admin Controls
                            </h3>
                            <p className="text-gray-600">
                                Manage doctors, patients, appointments, inventory, and hospital settings.
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer Button */}
                <div className="mt-10 text-center">
                    {editMode ? (
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition"
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    ) : (
                        <button
                            onClick={() => setEditMode(true)}
                            className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition"
                        >
                            Edit Profile
                        </button>
                    )}
                    {message && <p className="mt-3 text-green-600">{message}</p>}
                </div>
            </div>
        </div>
    );
}
