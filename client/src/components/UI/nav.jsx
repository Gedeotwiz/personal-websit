import { useLocation } from "react-router-dom";
import { GLink, GText } from "@/components/share";

function Nav() {
  const { pathname, hash } = useLocation();
  const isActive = (path, sectionHash) =>
    sectionHash ? pathname === "/" && hash === sectionHash : pathname === path;

  return (
    <header className="site-header">
      <GLink className="logo" href="/" aria-label="Gedeon home">
        <GText as="span">G</GText> GEDEON
        <GText as="span" className="logo-period">
          .
        </GText>
      </GLink>
      <nav aria-label="Main navigation">
        <GLink
          to="/about"
          aria-current={isActive("/about") ? "page" : undefined}
        >
          About
        </GLink>
        <GLink
          to="/#skills"
          aria-current={isActive("/", "#skills") ? "location" : undefined}
        >
          Skills
        </GLink>
        <GLink
          to="/#experience"
          aria-current={isActive("/", "#experience") ? "location" : undefined}
        >
          Experience
        </GLink>
        <GLink
          to="/#blogs"
          aria-current={isActive("/", "#blogs") ? "location" : undefined}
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
      <GLink className="header-cta" to="/contact">
        Let’s talk{" "}
        <GText as="span" aria-hidden="true">
          ↗
        </GText>
      </GLink>
    </header>
  );
}
export default Nav;
