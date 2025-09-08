import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import axios from "axios";

export default function DoctorList() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingDoctor, setEditingDoctor] = useState(null);
    const [doctorForm, setDoctorForm] = useState({
        name: "",
        specialization: "",
        experience: "",
        contact: "",
        profileImage: "",
    });

    const [userRole] = useState("admin");

    const navigate = useNavigate();
    const apiEndpoint = "http://localhost:5000/api/doctors";

    const Doctors = [
        {
            id: 1,
            name: "Dr. Ramesh Sharma",
            specialization: "Cardiologist",
            experience: 12,
            contact: "9876543210",
            profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
            id: 2,
            name: "Dr. Neha Verma",
            specialization: "Dermatologist",
            experience: 8,
            contact: "9876549876",
            profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
        },
    ];

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get(apiEndpoint);
                setDoctors(res.data.length ? res.data : Doctors);
            } catch (err) {
                console.error("Error fetching doctors, using list:", err);
                setDoctors(Doctors);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this doctor?")) {
            try {
                await axios.delete(`${apiEndpoint}/${id}`);
                setDoctors((prev) => prev.filter((doc) => doc.id !== id));
            } catch (err) {
                console.error("Error deleting doctor, removing from list anyway:", err);
                setDoctors((prev) => prev.filter((doc) => doc.id !== id));
            }
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDoctorForm({ ...doctorForm, [name]: value });
    };

    const handleAddOrEditDoctor = async (e) => {
        e.preventDefault();
        try {
            if (editingDoctor) {
                const res = await axios.put(`${apiEndpoint}/${editingDoctor.id}`, doctorForm);
                setDoctors((prev) =>
                    prev.map((doc) => (doc.id === editingDoctor.id ? res.data : doc))
                );
            } else {
                const res = await axios.post(apiEndpoint, doctorForm);
                setDoctors([...doctors, res.data]);
            }
            setDoctorForm({
                name: "",
                specialization: "",
                experience: "",
                contact: "",
                profileImage: "",
            });
            setEditingDoctor(null);
            setShowForm(false);
        } catch (err) {
            console.error("Error saving doctor:", err);
            if (!editingDoctor) {
                // Add to dummy list if API fails
                const tempDoctor = { ...doctorForm, id: Date.now() };
                setDoctors([...doctors, tempDoctor]);
            }
            setDoctorForm({
                name: "",
                specialization: "",
                experience: "",
                contact: "",
                profileImage: "",
            });
            setEditingDoctor(null);
            setShowForm(false);
        }
    };

    const handleEdit = (doctor) => {
        setEditingDoctor(doctor);
        setDoctorForm({ ...doctor });
        setShowForm(true);
    };

    if (loading) return <p className="text-center p-5">Loading doctors...</p>;

    return (
        <Layout>
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Doctor List</h1>
                    {["admin", "doctor"].includes(userRole) && (
                        <button
                            onClick={() => setShowForm(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            + Add Doctor
                        </button>
                    )}
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {doctors.map((doctor) => (
                        <div
                            key={doctor.id}
                            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition cursor-pointer"
                            onClick={() =>
                                navigate(`/doctor-profile/${doctor.id}`, { state: { ...doctor, role: userRole } })
                            }
                        >
                            <img
                                src={doctor.profileImage}
                                alt={doctor.name}
                                className="w-20 h-20 rounded-full mx-auto mb-3"
                            />
                            <div className="text-center">
                                <h2 className="text-lg font-semibold">{doctor.name}</h2>
                                <p className="text-gray-600">{doctor.specialization}</p>
                                <p className="text-gray-600">{doctor.experience} years exp</p>
                            </div>

                            {["admin"].includes(userRole) && (
                                <div className="flex justify-center gap-2 mt-3">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleEdit(doctor);
                                        }}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(doctor.id);
                                        }}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Add/Edit Doctor Modal */}
                {showForm && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
                        <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
                            <h2 className="text-xl font-semibold mb-4">
                                {editingDoctor ? "Edit Doctor" : "Add Doctor"}
                            </h2>
                            <form onSubmit={handleAddOrEditDoctor} className="space-y-3">
                                <input
                                    type="text"
                                    name="name"
                                    value={doctorForm.name}
                                    onChange={handleChange}
                                    placeholder="Doctor Name"
                                    required
                                    className="w-full px-3 py-2 border rounded-lg"
                                />
                                <input
                                    type="text"
                                    name="specialization"
                                    value={doctorForm.specialization}
                                    onChange={handleChange}
                                    placeholder="Specialization"
                                    required
                                    className="w-full px-3 py-2 border rounded-lg"
                                />
                                <input
                                    type="number"
                                    name="experience"
                                    value={doctorForm.experience}
                                    onChange={handleChange}
                                    placeholder="Experience (Years)"
                                    required
                                    className="w-full px-3 py-2 border rounded-lg"
                                />
                                <input
                                    type="text"
                                    name="contact"
                                    value={doctorForm.contact}
                                    onChange={handleChange}
                                    placeholder="Contact Number"
                                    required
                                    className="w-full px-3 py-2 border rounded-lg"
                                />
                                <input
                                    type="text"
                                    name="profileImage"
                                    value={doctorForm.profileImage}
                                    onChange={handleChange}
                                    placeholder="Profile Image URL"
                                    className="w-full px-3 py-2 border rounded-lg"
                                />

                                <div className="flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowForm(false);
                                            setEditingDoctor(null);
                                            setDoctorForm({
                                                name: "",
                                                specialization: "",
                                                experience: "",
                                                contact: "",
                                                profileImage: "",
                                            });
                                        }}
                                        className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                    >
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
