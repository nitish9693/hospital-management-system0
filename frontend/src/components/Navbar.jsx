import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef(null);

    // Toggle dropdown menu
    const toggleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Reusable Dropdown Component
    const Dropdown = ({ menuKey, title, links }) => (
        <li className="relative cursor-pointer">
            <div
                className="flex items-center gap-1"
                onClick={() => toggleMenu(menuKey)}
            >
                <NavLink
                    to={`/${menuKey}`}
                    className={({ isActive }) =>
                        `${isActive ? "border-b-2 border-red-500" : "text-black"}`
                    }
                >
                    {title}
                </NavLink>
                <FaCaretDown className="text-gray-600" />
            </div>
            {openMenu === menuKey && (
                <ul className="absolute bg-white shadow-lg rounded-md mt-2 w-44 p-2 z-50">
                    {links.map((link) => (
                        <li key={link.to}>
                            <Link
                                to={link.to}
                                className="block px-3 py-1 hover:bg-gray-100"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );

    return (
        <div className="bg-white shadow-md py-3">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
                {/* Logo */}
                <Link to="/">
                    <h1 className="text-3xl font-bold">HMS</h1>
                </Link>

                {/* Hamburger button (mobile only) */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Desktop Navigation */}
                <nav ref={navRef} className="hidden md:block">
                    <ul className="flex gap-7 items-center font-semibold text-sm">
                        <Dropdown
                            menuKey="dashboard"
                            title="Dashboard"
                            links={[
                                { to: "/dashboard/overview", label: "Overview" },
                                { to: "/dashboard/reports", label: "Reports" },
                                { to: "/dashboard/settings", label: "Settings" },
                            ]}
                        />
                        <Dropdown
                            menuKey="doctor"
                            title="Doctor"
                            links={[
                                { to: "/doctor/list", label: "Doctor List" },
                                { to: "/doctor/schedule", label: "Schedule" },
                                { to: "/doctor/specializations", label: "Specializations" },
                            ]}
                        />
                        <Dropdown
                            menuKey="patient"
                            title="Patient"
                            links={[
                                { to: "/patient/list", label: "Patient List" },
                                { to: "/patient/admissions", label: "Admissions" },
                                { to: "/patient/history", label: "Medical History" },
                            ]}
                        />
                        <Dropdown
                            menuKey="appointment"
                            title="Appointment"
                            links={[
                                { to: "/appointment/new", label: "New Appointment" },
                                { to: "/appointment/upcoming", label: "Upcoming" },
                                { to: "/appointment/history", label: "History" },
                            ]}
                        />
                        <Dropdown
                            menuKey="lab"
                            title="Lab"
                            links={[
                                { to: "/lab/tests", label: "Lab Tests" },
                                { to: "/lab/results", label: "Results" },
                                { to: "/lab/requests", label: "Requests" },
                            ]}
                        />
                        <Dropdown
                            menuKey="pharmacy"
                            title="Pharmacy"
                            links={[
                                { to: "/pharmacy/inventory", label: "Inventory" },
                                { to: "/pharmacy/orders", label: "Orders" },
                                { to: "/pharmacy/billing", label: "Billing" },
                            ]}
                        />
                    </ul>
                </nav>

                {/* Login Button (desktop only) */}
                <div className="hidden md:block">
                    <Link
                        to="/login"
                        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                    >
                        Login
                    </Link>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-gray-50 px-4 py-4 space-y-4">
                    <ul className="flex flex-col gap-4 font-semibold text-sm">
                        <li>
                            <NavLink to="/dashboard" className="block">Dashboard</NavLink>
                        </li>
                        <li>
                            <NavLink to="/doctor" className="block">Doctor</NavLink>
                        </li>
                        <li>
                            <NavLink to="/patient" className="block">Patient</NavLink>
                        </li>
                        <li>
                            <NavLink to="/appointment" className="block">Appointment</NavLink>
                        </li>
                        <li>
                            <NavLink to="/lab" className="block">Lab</NavLink>
                        </li>
                        <li>
                            <NavLink to="/pharmacy" className="block">Pharmacy</NavLink>
                        </li>
                    </ul>

                    {/* Mobile Login Button */}
                    <Link
                        to="/login"
                        className="block w-full text-center mt-3 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                    >
                        Login
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Navbar;
