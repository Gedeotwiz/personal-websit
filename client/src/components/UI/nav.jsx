function Nav() {
  return (
    <header className="site-header">
      <a className="logo" href="#home" aria-label="Gedeon home">
        <span>G</span> GEDEON<span className="logo-period">.</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="header-cta" href="#contact">
        Let’s talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
export default Nav;
