import { Outlet } from "react-router-dom";
import Nav from "./nav";
import Footer from "./footer";

function Layout() {
    return <div className="layout">
        <Nav />
        <main>
            <Outlet />
        </main>
        <Footer />
    </div>;
}

export default Layout;
