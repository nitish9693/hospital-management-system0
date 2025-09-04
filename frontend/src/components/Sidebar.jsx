import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
            <h2 className="text-2xl font-bold mb-6">🏥 HMS</h2>
            <nav className="flex flex-col space-y-3">
                <Link to="/admin" className="hover:bg-gray-700 p-2 rounded">Admin Dashboard</Link>
                <Link to="/doctor" className="hover:bg-gray-700 p-2 rounded">Doctor Dashboard</Link>
            </nav>
        </aside>
    );
};

export default Sidebar;
