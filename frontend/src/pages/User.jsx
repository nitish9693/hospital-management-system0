import { useState, useEffect } from "react";
import { FaUserShield, FaUserMd, FaHospital, FaCog, FaPhone, FaHome } from "react-icons/fa";
import axios from "axios";

export default function UserProfile() {
    const [user, setUser] = useState(null); // Logged-in user
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            const parsedUser = JSON.parse(savedUser);
            setUser(parsedUser);
            setFormData(parsedUser);
        }
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const response = await axios.put("YOUR_API_ENDPOINT", formData);
            if (response.status === 200) {
                setUser(formData);
                localStorage.setItem("user", JSON.stringify(formData));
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

    if (!user) return <p>Loading...</p>;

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

                    {/* Updated: Name above email */}
                    <h1 className="text-2xl font-semibold text-gray-800">{user.name}</h1>
                    <p className="text-gray-600 mt-1">{user.email}</p>

                    <h2 className="text-xl font-bold text-gray-800 mt-2">
                        {user.role === "admin" ? "Admin Profile" : "User Profile"}
                    </h2>
                </div>

                {/* Profile Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-700">Name</h3>
                        {editMode ? (
                            <input
                                type="text"
                                name="name"
                                value={formData.name || ""}
                                onChange={handleChange}
                                className="w-full border p-2 rounded mt-1"
                            />
                        ) : (
                            <p className="text-gray-600">{user.name}</p>
                        )}
                    </div>

                    {/* Contact */}
                    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                            <FaPhone /> Contact
                        </h3>
                        {editMode ? (
                            <input
                                type="text"
                                name="contact"
                                value={formData.contact || ""}
                                onChange={handleChange}
                                className="w-full border p-2 rounded mt-1"
                            />
                        ) : (
                            <p className="text-gray-600">{user.contact}</p>
                        )}
                    </div>

                    {/* Address */}
                    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm col-span-1 sm:col-span-2">
                        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                            <FaHome /> Address
                        </h3>
                        {editMode ? (
                            <input
                                type="text"
                                name="address"
                                value={formData.address || ""}
                                onChange={handleChange}
                                className="w-full border p-2 rounded mt-1"
                            />
                        ) : (
                            <p className="text-gray-600">{user.address}</p>
                        )}
                    </div>

                    {/* Doctor Fields */}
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
                                        value={formData.hospital || ""}
                                        onChange={handleChange}
                                        className="w-full border p-2 rounded mt-1"
                                    />
                                ) : (
                                    <p className="text-gray-600">{user.hospital}</p>
                                )}
                            </div>
                            <div className="p-4 border rounded-lg bg-gray-50 shadow-sm">
                                <h3 className="text-lg font-semibold text-gray-700">Specialization</h3>
                                {editMode ? (
                                    <input
                                        type="text"
                                        name="specialization"
                                        value={formData.specialization || ""}
                                        onChange={handleChange}
                                        className="w-full border p-2 rounded mt-1"
                                    />
                                ) : (
                                    <p className="text-gray-600">{user.specialization}</p>
                                )}
                            </div>
                        </>
                    )}

                    {/* Admin Controls */}
                    {user.role === "admin" && (
                        <div className="p-4 border rounded-lg bg-gray-50 shadow-sm col-span-2">
                            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                                <FaCog /> Admin Controls
                            </h3>
                            {editMode ? (
                                <textarea
                                    name="adminControls"
                                    value={
                                        formData.adminControls ||
                                        "Manage doctors, patients, appointments, inventory, hospital settings."
                                    }
                                    onChange={handleChange}
                                    className="w-full border p-2 rounded mt-1"
                                />
                            ) : (
                                <p className="text-gray-600">
                                    Manage doctors, patients, appointments, inventory, and hospital settings.
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer Buttons */}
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
