import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Nav from "./nav";
import Footer from "./footer";
import logo from "@/assets/logo.png";
import PageTransitionContext from "./page-transition-context.jsx";

function Layout() {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timer = useRef(null);

  const navigateWithTransition = useCallback(
    (to) => {
      if (timer.current) return;
      setIsTransitioning(true);
      timer.current = window.setTimeout(() => {
        navigate(to);
        setIsTransitioning(false);
        timer.current = null;
      }, 3000);
    },
    [navigate],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <PageTransitionContext.Provider value={navigateWithTransition}>
      <div className="layout">
        <Nav />
        <main>
          <Outlet />
        </main>
        <Footer />
        {isTransitioning && (
          <div
            className="page-transition"
            role="status"
            aria-label="Loading page"
          >
            <img src={logo} alt="" />
          </div>
        )}
      </div>
    </PageTransitionContext.Provider>
  );
}

export default Layout;
