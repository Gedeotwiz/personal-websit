import { Link } from "react-router-dom";
function Nav() {
  return (
    <header className="site-header">
      <a className="logo" href="#home" aria-label="Gedeon home">
        <span>G</span> GEDEON<span className="logo-period">.</span>
      </a>
      <nav aria-label="Main navigation">
        <Link href="/about">About</Link>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#blogs">Blogs</a>
        <Link href="/contact">Contact</Link>
      </nav>
      <Link className="header-cta" href="#contact">
        Let’s talk <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
export default Nav;
