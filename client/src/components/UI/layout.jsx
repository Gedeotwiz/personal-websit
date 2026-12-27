import { GContainer } from "@/components/share";
import { Outlet } from "react-router-dom";
import Nav from "./nav";
import Footer from "./footer";

function Layout() {
  return (
    <GContainer className="layout">
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </GContainer>
  );
}

export default Layout;
