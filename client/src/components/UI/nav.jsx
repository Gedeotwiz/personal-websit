import { Link } from "react-router-dom";
function Nav() {
  return (
    <header className="site-header">
      <a className="logo" href="#home" aria-label="Gedeon home">
        <span>G</span> GEDEON<span className="logo-period">.</span>
      </a>
      <nav aria-label="Main navigation">
        <Link href="about">About</Link>
        <Link href="#skills">Skills</Link>
        <Link href="projects">Projects</Link>
        <Link href="#blogs">Blogs</Link>
        <Link href="#contact">Contact</Link>
        
      </nav>
      <Link className="header-cta" href="#contact">
        Let’s talk <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
export default Nav;
