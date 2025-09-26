import { useLocation, useParams } from "react-router-dom";
import { useState } from "react";
import { FaStar, FaPhone, FaUserMd, FaMedal, FaSyringe } from "react-icons/fa";

export default function DoctorProfile() {
    const { id } = useParams();
    const location = useLocation();
    const doctor = location.state?.doctor;

    if (!doctor) {
        return <p className="text-center p-5">Doctor details not found for ID {id}</p>;
    }

    const role = doctor?.role || "patient";

    const [profile, setProfile] = useState({
        ...doctor,
        bio: doctor?.bio || "Dedicated healthcare professional with expertise in patient care and medical research.",
        achievements: doctor?.achievements || "Published 5+ research papers in reputed journals.",
        qualifications: doctor?.qualifications || "MBBS, MD (Medicine)",
        specialization: doctor?.specialization || "General Physician",
        experience: doctor?.experience || 10,
        contact: doctor?.contact || "+91 9876543210",
        surgeries: doctor?.surgeries || ["Cardiac Bypass Surgery", "Knee Replacement", "Appendix Removal"],
        rating: doctor?.rating || 4,
        reviews: doctor?.reviews || ["Very good doctor", "Helpful and kind"],
    });

    const [isEditing, setIsEditing] = useState(false);
    const [newReview, setNewReview] = useState("");
    const [newRating, setNewRating] = useState(0);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile({ ...profile, [name]: value });
    };

    const handleSave = () => {
        setIsEditing(false);
        console.log("✅ Updated Profile:", profile);
    };

    const handleAddReview = () => {
        if (newReview.trim() !== "") {
            setProfile({
                ...profile,
                reviews: [...profile.reviews, newReview],
                rating: newRating > 0 ? newRating : profile.rating,
            });
            setNewReview("");
            setNewRating(0);
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col md:flex-row">
                <div className="bg-gray-100 p-6 flex flex-col items-center md:w-1/3">
                    <img
                        src={profile.profileImage || "https://via.placeholder.com/150"}
                        alt={profile.name}
                        className="w-40 h-40 object-cover rounded-full border-4 border-blue-500 shadow-md"
                    />
                    <h2 className="text-2xl font-bold mt-4">{profile.name}</h2>
                    <p className="text-gray-600 text-lg flex items-center gap-2">
                        <FaUserMd /> {profile.specialization}
                    </p>
                    <p className="mt-3 text-center text-gray-700 italic">{profile.bio}</p>
                </div>

                <div className="p-6 md:w-2/3 space-y-4">
                    <p><strong>Experience:</strong> {profile.experience}+ years</p>
                    <p className="flex items-center gap-2">
                        <FaPhone className="text-blue-600" />
                        <strong>Contact:</strong> {profile.contact}
                    </p>

                    <div>
                        <label className="font-semibold flex items-center gap-2">
                            <FaSyringe className="text-red-500" /> Surgeries Expertise:
                        </label>
                        {isEditing ? (
                            <textarea
                                name="surgeries"
                                value={profile.surgeries.join(", ")}
                                onChange={(e) =>
                                    setProfile({ ...profile, surgeries: e.target.value.split(",") })
                                }
                                className="w-full border p-2 rounded mt-1"
                            />
                        ) : (
                            <ul className="list-disc ml-6 mt-1 text-gray-700">
                                {profile.surgeries.map((surgery, index) => (
                                    <li key={index}>{surgery}</li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {["admin", "doctor"].includes(role) && (
                        <>
                            <div>
                                <label className="font-semibold flex items-center gap-2">
                                    <FaMedal className="text-yellow-500" /> Achievements:
                                </label>
                                {isEditing ? (
                                    <textarea
                                        name="achievements"
                                        value={profile.achievements}
                                        onChange={handleChange}
                                        className="w-full border p-2 rounded mt-1"
                                    />
                                ) : (
                                    <p>{profile.achievements}</p>
                                )}
                            </div>

                            <div>
                                <label className="block font-semibold">Qualifications:</label>
                                {isEditing ? (
                                    <textarea
                                        name="qualifications"
                                        value={profile.qualifications}
                                        onChange={handleChange}
                                        className="w-full border p-2 rounded mt-1"
                                    />
                                ) : (
                                    <p>{profile.qualifications}</p>
                                )}
                            </div>
                        </>
                    )}

                    <div>
                        <label className="block font-semibold">Reviews & Ratings:</label>
                        <div className="flex gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <FaStar
                                    key={star}
                                    className={`${star <= profile.rating ? "text-yellow-500" : "text-gray-400"}`}
                                />
                            ))}
                        </div>
                        <ul className="list-disc ml-6 text-gray-700">
                            {profile.reviews.map((rev, index) => (
                                <li key={index}>{rev}</li>
                            ))}
                        </ul>
                    </div>

                    {role === "patient" && (
                        <div className="mt-3">
                            <input
                                type="text"
                                value={newReview}
                                onChange={(e) => setNewReview(e.target.value)}
                                placeholder="Add new review"
                                className="w-full border p-2 rounded"
                            />
                            <div className="flex gap-2 mt-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FaStar
                                        key={star}
                                        className={`cursor-pointer ${star <= newRating ? "text-yellow-500" : "text-gray-400"}`}
                                        onClick={() => setNewRating(star)}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={handleAddReview}
                                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Add Review
                            </button>
                        </div>
                    )}


                    {["admin", "doctor"].includes(role) && (
                        <div className="flex gap-4 mt-6">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={handleSave}
                                        className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="px-5 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
