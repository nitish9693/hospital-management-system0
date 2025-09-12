import Header from './Navbar';
import Footer from './Footer';
import { Helmet } from "react-helmet";
import { useAuth } from "../components/context/Auth";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import DoctorDashboard from "../pages/dashboard/DoctorDashboard";

function Layout({ children, title, description, keywords, author }) {
    const { auth } = useAuth();  // ✅ fixed

    // ye check karega ki abhi path homepage hai
    const isHomePage = window.location.pathname === "/";

    // role ke hisaab se render
    const renderHomeContent = () => {
        if (!auth?.user) {
            return children; // guest → normal Home page
        }
        switch (auth.user.role) {
            case "admin":
                return <AdminDashboard />;
            case "doctor":
                return <DoctorDashboard />;
            default:
                return children; // koi aur role → normal Home
        }
    };

    return (
        <div>
            <Helmet>
                <meta charSet="utf-8" />
                <meta name="description" content={description} />
                <meta name="keywords" content={keywords} />
                <meta name="author" content={author} />
                <title>{title}</title>
            </Helmet>
            <Header />
            <main style={{ minHeight: '70vh' }}>
                {isHomePage ? renderHomeContent() : children}
            </main>
            <Footer />
        </div>
    );
};

Layout.defaultProps = {
    title: "Ecommerce App - Shop now",
    description: "Mern Stack Project",
    keywords: "mern,react,node,mongodb",
    author: "Deeptech"
};

export default Layout;
