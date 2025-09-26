import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DoctorList() {
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const dummyDoctors = [
        {
            id: 1,
            name: "Dr. John Smith",
            specialization: "Cardiologist",
            experience: 10,
            contact: "9876543210",
            profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
            bio: "Expert in heart diseases with 10+ years experience.",
        },
        {
            id: 2,
            name: "Dr. Sarah Lee",
            specialization: "Dermatologist",
            experience: 5,
            contact: "9876501234",
            profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
            bio: "Specialist in skin care and cosmetic treatments.",
        },
        {
            id: 3,
            name: "Dr. Rakesh Kumar",
            specialization: "Neurologist",
            experience: 8,
            contact: "9876549870",
            profileImage: "https://randomuser.me/api/portraits/men/65.jpg",
            bio: "Neuro specialist, focusing on brain and spinal disorders.",
        },
    ];

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/doctors");
                setDoctors(res.data.length ? res.data : dummyDoctors);
            } catch (err) {
                console.warn("API failed, using dummy data.");
                setDoctors(dummyDoctors);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    // Safe filtering
    const filteredDoctors = doctors.filter((doc) => {
        const query = search.toLowerCase();
        const name = doc.name?.toLowerCase() || "";
        const specialization = doc.specialization?.toLowerCase() || "";
        return name.includes(query) || specialization.includes(query);
    });

    if (loading) return <p className="text-center p-6">Loading doctors...</p>;

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-blue-700">👨‍⚕️ Doctor List</h2>
                <button
                    onClick={() => navigate("/doctor-form")}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
                >
                    Add Doctor
                </button>
            </div>

            {/* Search */}
            <div className="mb-6 flex gap-2">
                <input
                    type="text"
                    placeholder="Search doctor..."
                    className="border p-2 rounded w-full shadow-sm focus:ring focus:ring-blue-300"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button
                    className="bg-blue-600 text-white px-4 rounded shadow hover:bg-blue-700"
                >
                    Search
                </button>
            </div>

            {/* Doctor Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.length > 0 ? (
                    filteredDoctors.map((doc) => (
                        <div
                            key={doc.id}
                            className="bg-white border rounded-xl shadow-lg hover:shadow-2xl transition p-5 flex flex-col items-center"
                        >
                            {/* Profile Image */}
                            <img
                                src={doc.profileImage || "https://via.placeholder.com/150"}
                                alt={doc.name || "Doctor"}
                                className="w-28 h-28 rounded-full border-4 border-blue-200 object-cover mb-4"
                            />

                            {/* Doctor Info */}
                            <h3 className="text-xl font-semibold text-gray-800">
                                {doc.name || "N/A"}
                            </h3>
                            <p className="text-blue-600 font-medium">
                                {doc.specialization || "N/A"}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                                Experience: {doc.experience || "N/A"} years
                            </p>
                            <p className="text-gray-600 mt-2">
                                📞 <span className="font-medium">{doc.contact || "Not Available"}</span>
                            </p>

                            {/* View Profile Link */}
                            <Link
                                to={`/doctor/${doc.id}`}
                                state={{ doctor: doc }}
                                className="mt-4 bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600"
                            >
                                View Profile
                            </Link>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-600">
                        No doctors found.
                    </p>
                )}
            </div>
        </div>
    );
}
