import { useState } from "react";
import Layout from "./../../components/Layout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../components/context/Auth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { auth, setAuth } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post(
                "http://localhost:5000/api/admin/login",
                { email, password }
            );

            if (res.data.success) {
                toast.success(res.data.message);

                localStorage.setItem("token", res.data.token);
                localStorage.setItem("user", JSON.stringify(res.data.user));

                setAuth({ token: res.data.token, user: res.data.user });

                // role-based navigation
                // switch (res.data.user.role) {
                //     case "admin":
                //         navigate("/admin/dashboard");
                //         break;
                //     case "doctor":
                //         navigate("/doctor/dashboard");
                //         break;
                //     case "patient":
                //         navigate("/patient/dashboard");
                //         break;
                //     default:
                navigate("/"); // agar role unknown hai to homepage
                // }
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout title="Login - HMS">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
                <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                        Login to HMS
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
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
                                autoFocus
                            />
                        </div>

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

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 text-white font-semibold rounded-lg transition duration-200 ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                                }`}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <div className="text-center mt-4 text-sm text-gray-600">
                        <p>
                            Don’t have an account?{" "}
                            <button
                                onClick={() => navigate("/register")}
                                className="text-blue-600 hover:underline"
                            >
                                Register
                            </button>
                        </p>
                        <p>
                            <button
                                onClick={() => navigate("/forgot-password")}
                                className="text-red-500 hover:underline"
                            >
                                Forgot Password?
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Login;
