import { BsInstagram, BsX, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("✅ Thank you for subscribing to HMS updates!");
    };

    return (
        <footer className="bg-gray-900 text-gray-300 pt-10 pb-6 w-full">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
                {/* Company Info */}
                <div>
                    <Link to={"/"}>
                        <h1 className="text-white text-3xl font-bold">🏥 HMS</h1>
                    </Link>
                    <p className="mt-3 text-sm">
                        Simplifying hospital management with modern digital solutions.
                    </p>
                    <p className="mt-2 text-sm">XYZ Place, Delhi, India</p>
                    <p className="text-sm">Email: support@hms.com</p>
                    <p className="text-sm">Phone: (123) 451-6465</p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link to="/contact" className="hover:text-blue-400 transition">
                                Contact Us
                            </Link>
                        </li>
                        <li>
                            <Link to="/faq" className="hover:text-blue-400 transition">
                                FAQ
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/appointments"
                                className="hover:text-blue-400 transition"
                            >
                                Appointments
                            </Link>
                        </li>
                        <li>
                            <Link to="/reports" className="hover:text-blue-400 transition">
                                Reports
                            </Link>
                        </li>
                        <li>
                            <Link to="/support" className="hover:text-blue-400 transition">
                                Support
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
                    <div className="flex space-x-5 text-2xl">
                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                            className="hover:text-blue-400 transition"
                        >
                            <FaFacebook />
                        </a>
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            className="hover:text-pink-400 transition"
                        >
                            <BsInstagram />
                        </a>
                        <a
                            href="https://www.youtube.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="YouTube"
                            className="hover:text-red-500 transition"
                        >
                            <BsYoutube />
                        </a>
                        <a
                            href="https://x.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Twitter"
                            className="hover:text-sky-400 transition"
                        >
                            <BsX />
                        </a>
                    </div>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Stay Updated</h3>
                    <p className="text-sm mb-4">
                        Subscribe to get health tips, reports, and patient care updates.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <input
                            type="text"
                            placeholder="Your name"
                            className="w-full p-3 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                        <input
                            type="email"
                            placeholder="Your email"
                            className="w-full p-3 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                        <textarea
                            placeholder="Message (optional)"
                            rows="3"
                            className="w-full p-3 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
                <p>
                    &copy; {new Date().getFullYear()}{" "}
                    <span className="text-blue-400 font-semibold">HMS</span>. All rights
                    reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
