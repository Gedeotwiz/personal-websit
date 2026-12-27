import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "./nav";
import Footer from "./footer";
import { GContainer } from "@/components/share";

function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;

    const sectionId = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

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
