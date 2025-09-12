import { useState } from "react";
import Layout from "./../../components/Layout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [role, setRole] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post(
                "http://localhost:5000/api/admin/register",
                { name, email, password, phone, role },
                { headers: { "Content-Type": "application/json" } }
            );

            if (res.data?.success) {
                toast.success(res.data.message || "Registered successfully!");

                // redirect based on role
                switch (role) {
                    case "admin":
                        navigate("/admin/dashboard");
                        break;
                    case "doctor":
                        navigate("/doctor/dashboard");
                        break;
                    case "nurse":
                        navigate("/nurse/dashboard");
                        break;
                    case "receptionist":
                        navigate("/receptionist/dashboard");
                        break;
                    case "lab":
                        navigate("/lab/dashboard");
                        break;
                    case "pharmacy":
                        navigate("/pharmacy/dashboard");
                        break;
                    case "medicalStore":
                        navigate("/medical-store/dashboard");
                        break;
                    case "patient":
                        navigate("/patient/dashboard");
                        break;
                    default:
                        navigate("/login");
                }
            } else {
                toast.error(res.data?.message || "Registration failed!");
            }
        } catch (error) {
            console.error("REGISTER ERROR:", error.response?.data || error.message);
            toast.error(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout title="Register - HMS">
            <ToastContainer />
            <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-br from-indigo-50 to-blue-100 px-4">
                <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                        Register Account
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Full Name */}
                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your name"
                                required
                                autoFocus
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your password"
                                required
                            />
                        </div>


                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">
                                Phone
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your phone number"
                            />
                        </div>

                        {/* Role */}
                        <div>
                            <label className="block text-gray-700 text-sm font-medium mb-1">
                                Select Role
                            </label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full p-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="">Select Role</option>
                                <option value="admin">Admin</option>
                                <option value="doctor">Doctor</option>
                                <option value="nurse">Nurse</option>
                                <option value="receptionist">Receptionist</option>
                                <option value="lab">Lab</option>
                                <option value="pharmacy">Pharmacy</option>
                                <option value="medicalStore">Medical Store</option>
                                <option value="patient">Patient</option>
                            </select>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 text-white font-semibold rounded-lg transition duration-200 ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                                }`}
                        >
                            {loading ? "Registering..." : "Register"}
                        </button>
                    </form>

                    {/* Login link */}
                    <div className="text-center mt-4 text-sm text-gray-600">
                        <p>
                            Already have an account?{" "}
                            <button
                                onClick={() => navigate("/login")}
                                className="text-blue-600 hover:underline"
                            >
                                Login
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Register;
