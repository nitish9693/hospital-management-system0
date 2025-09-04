import { useState } from "react";
import Layout from "./../../components/Layout";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // form submit function
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(
                // "https://deepak-lfxu.onrender.com/api/v1/auth/login",
                { email, password }
            );

            if (res.data.success) {
                toast.success(res.data.message);

                // Save token & user in localStorage (for auth)
                localStorage.setItem("auth", JSON.stringify(res.data));

                // Navigate based on role
                if (res.data.user.role === "admin") {
                    navigate("/admin/dashboard");
                } else {
                    navigate("/");
                }
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("Invalid credentials, please try again.");
        }
    };

    return (
        <Layout title="Login - HMS">
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
                <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                        Login to HMS
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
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
                                autoFocus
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

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
                        >
                            Login
                        </button>
                    </form>

                    {/* Extra links */}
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
