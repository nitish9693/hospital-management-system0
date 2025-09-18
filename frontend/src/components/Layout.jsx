import Header from './Navbar';
import Footer from './Footer';
import { Helmet } from "react-helmet";
import { Outlet } from "react-router-dom";

function Layout({ title, description, keywords, author }) {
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
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

Layout.defaultProps = {
    title: "HMS App",
    description: "Mern Stack Project",
    keywords: "mern,react,node,mongodb",
    author: "-"
};

export default Layout;
