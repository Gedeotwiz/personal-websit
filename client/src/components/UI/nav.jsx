import { useState } from "react";
import { useLocation } from "react-router-dom";
import { GLink, GText } from "@/components/share";
import { FiMenu } from "react-icons/fi";

function Nav() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (path, sectionHash) =>
    sectionHash ? pathname === "/" && hash === sectionHash : pathname === path;
  const currentPage =
    pathname === "/about"
      ? "About"
      : pathname === "/contact"
        ? "Contact"
        : hash === "#skills"
          ? "Skills"
          : hash === "#experience"
            ? "Experience"
            : hash === "#blogs"
              ? "Blogs"
              : "Home";

  return (
    <header className="site-header">
      <GLink className="logo" href="/" aria-label="Gedeon home">
        <GText as="span">G</GText> GEDEON
        <GText as="span" className="logo-period">
          .
        </GText>
      </GLink>
      {currentPage !== "Home" && (
        <span className="mobile-current-page" aria-live="polite">
          / {currentPage}
        </span>
      )}
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <FiMenu aria-hidden="true" />
      </button>
      <div className={`mobile-menu-panel${menuOpen ? " is-open" : ""}`}>
        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          onClick={() => setMenuOpen(false)}
        >
          <GLink
            to="/about"
            aria-current={isActive("/about") ? "page" : undefined}
          >
            About
          </GLink>
          <GLink
            to="/#skills"
            aria-current={
              isActive("/#skills", "#skills") ? "location" : undefined
            }
          >
            Skills
          </GLink>
          <GLink
            to="/#experience"
            aria-current={
              isActive("/#experience", "#experience") ? "location" : undefined
            }
          >
            Experience
          </GLink>
          <GLink
            to="/#blogs"
            aria-current={
              isActive("/#blogs", "#blogs") ? "location" : undefined
            }
          >
            Blogs
          </GLink>
          <GLink
            to="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
          >
            Contact
          </GLink>
        </nav>
        <GLink
          className="header-cta"
          to="/contact"
          onClick={() => setMenuOpen(false)}
        >
          Let’s talk{" "}
          <GText as="span" aria-hidden="true">
            ↗
          </GText>
        </GLink>
      </div>
    </header>
  );
}
export default Nav;
