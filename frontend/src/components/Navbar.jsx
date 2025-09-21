import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaCaretDown, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navRef = useRef(null);
    const navigate = useNavigate();

    const toggleMenu = (menu) => setOpenMenu(openMenu === menu ? null : menu);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) setUser(JSON.parse(savedUser));
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/");
    };

    const Dropdown = ({ menuKey, title, links }) => (
        <li className="relative cursor-pointer">
            <div className="flex items-center gap-1" onClick={() => toggleMenu(menuKey)}>
                <NavLink to={`/${menuKey}`} className={({ isActive }) =>
                    `${isActive ? "border-b-2 border-red-500" : "text-black"}`
                }>
                    {title}
                </NavLink>
                <FaCaretDown className="text-gray-600" />
            </div>
            {openMenu === menuKey && (
                <ul className="absolute bg-white shadow-lg rounded-md mt-2 w-44 p-2 z-50">
                    {links.map((link) => (
                        <li key={link.to}>
                            <Link to={link.to} className="block px-3 py-1 hover:bg-gray-100">{link.label}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );

    const menuList = [
        {
            key: "dashboard",
            title: "Dashboard",
            links: [{ to: "/admin-dashboard", label: "Admin Dashboard" },
                 { to: "/lab-dashboard", label: "Lab Dashboard" },
                 { to: "/medical-dashboard", label: "Medical Dashboard" },
                 { to: "/nurse-dashboard", label: "Nurse Dashboard" }]
        },
        {
            key: "doctor",
            title: "Doctor",
            links: [
                { to: "/doctor-list", label: "Doctor List" },
                { to: "/doctor-profile", label: "Profile" },
                { to: "/doctor-specializations", label: "Specializations" }
            ]
        },
        {
            key: "receptionist",
            title: "Receptionist",
            links: [
                { to: "/patient-list", label: "Patient List" },
                { to: "/patient-form", label: "Patient Form" },
                { to: "/patient-profile", label: "Patient Profile" }
            ]
        },
        {
            key: "lab",
            title: "Lab",
            links: [
                { to: "/lab/tests", label: "Lab Tests" },
                { to: "/lab/results", label: "Results" },
                { to: "/lab/requests", label: "Requests" }
            ]
        },
        {
            key: "pharmacy",
            title: "Pharmacy",
            links: [
                { to: "/inventory", label: "Inventory" },
                { to: "/orders", label: "Orders" },
                { to: "/billing", label: "Billing" }
            ]
        }
    ];

    return (
        <div className="bg-white shadow-md py-3">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
                <Link to="/"><h1 className="text-3xl font-bold">HMS</h1></Link>
                <button className="md:hidden text-2xl" onClick={() => setMobileOpen(!mobileOpen)}>
                    {mobileOpen ? <FaTimes /> : <FaBars />}
                </button>


                <nav ref={navRef} className="hidden md:block">
                    <ul className="flex gap-7 items-center font-semibold text-sm">
                        {menuList.map(menu => (
                            <Dropdown key={menu.key} menuKey={menu.key} title={menu.title} links={menu.links} />
                        ))}
                    </ul>
                </nav>

                <div className="hidden md:block">
                    {user ? (
                        <div className="flex items-center gap-2">
                            <img src={user.profilePic || "/default.png"} alt="profile" className="w-8 h-8 rounded-full" />
                            <span>{user.name} ({user.role})</span>
                            <button onClick={handleLogout} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition">Login</Link>
                    )}
                </div>
            </div>


            {mobileOpen && (
                <div className="md:hidden bg-gray-50 px-4 py-4 space-y-4">
                    <ul className="flex flex-col gap-4 font-semibold text-sm">
                        {menuList.map(menu => (
                            <li key={menu.key}>
                                <span className="font-semibold">{menu.title}</span>
                                <ul className="ml-2">
                                    {menu.links.map(link => (
                                        <li key={link.to}><Link to={link.to} className="block">{link.label}</Link></li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>


                    {user ? (
                        <div className="flex flex-col items-center mt-3 gap-2">
                            <img src={user.profilePic || "/default.png"} alt="profile" className="w-10 h-10 rounded-full" />
                            <span>{user.name} ({user.role})</span>
                            <button onClick={handleLogout} className="w-full px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="block w-full text-center mt-3 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition">Login</Link>
                    )}
                </div>
            )}
        </div>
    );
};

export default Navbar;
