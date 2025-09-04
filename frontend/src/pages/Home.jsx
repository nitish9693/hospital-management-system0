import Layout from "../components/Layout"
import { FaUserMd, FaUsers, FaCalendarCheck, FaFlask, FaPills } from "react-icons/fa";

const Home = () => {
    return (
        <Layout>

            <section className="py-16 max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
                    Our Key Features
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <FaUsers className="text-red-500 text-4xl mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Patient Management</h3>
                        <p className="text-gray-600">Easily manage patient records, admissions, and medical history.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <FaUserMd className="text-red-500 text-4xl mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Doctor Management</h3>
                        <p className="text-gray-600">Schedule, manage, and track doctors and their specializations.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <FaCalendarCheck className="text-red-500 text-4xl mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Appointments</h3>
                        <p className="text-gray-600">Book and manage appointments efficiently with real-time tracking.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <FaFlask className="text-red-500 text-4xl mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Lab Management</h3>
                        <p className="text-gray-600">Track lab tests, requests, and patient results in one dashboard.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                        <FaPills className="text-red-500 text-4xl mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Pharmacy</h3>
                        <p className="text-gray-600">Maintain pharmacy inventory, orders, and billing with ease.</p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-white py-16 shadow-inner">
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
                    <div>
                        <h3 className="text-3xl font-bold text-red-600">150+</h3>
                        <p className="text-gray-600">Doctors</p>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-red-600">1200+</h3>
                        <p className="text-gray-600">Patients</p>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-red-600">500+</h3>
                        <p className="text-gray-600">Appointments</p>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-red-600">300+</h3>
                        <p className="text-gray-600">Lab Tests</p>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
export default Home



// import { Link } from "react-router-dom";
// import { FaUserMd, FaUsers, FaCalendarCheck, FaFlask, FaPills } from "react-icons/fa";

// const Home = () => {
//     return (
//         <div className="bg-gray-50 min-h-screen">
//             {/* Hero Section */}
//             <section className="bg-gradient-to-r from-red-500 to-red-700 text-white py-20">
//                 <div className="max-w-6xl mx-auto text-center px-6">
//                     <h1 className="text-4xl md:text-5xl font-bold mb-6">
//                         Welcome to Hospital Management System
//                     </h1>
//                     <p className="text-lg md:text-xl mb-8">
//                         Streamline hospital operations, manage doctors, patients, labs & pharmacy in one place.
//                     </p>
//                     <Link
//                         to="/login"
//                         className="px-6 py-3 bg-white text-red-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
//                     >
//                         Get Started
//                     </Link>
//                 </div>
//             </section>

//             {/* Features Section */}
            

//             {/* Footer */}
//             <footer className="bg-gray-900 text-gray-300 py-6 text-center mt-10">
//                 <p>© {new Date().getFullYear()} Hospital Management System. All Rights Reserved.</p>
//             </footer>
//         </div>
//     );
// };

// export default Home;
