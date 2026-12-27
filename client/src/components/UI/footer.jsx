import { GLink } from "@/components/share";

function Footer() {
  return (
    <footer className="site-footer">
      <GLink className="logo" to="/">
        <span>G</span> GEDEON<span className="logo-period">.</span>
      </GLink>
      <p>DESIGNED WITH CARE · BUILT FOR EVERYONE</p>
      <a href="#home">BACK TO TOP ↑</a>
      <small>
        © <span id="year">2026</span>
        GEDEON
      </small>
    </footer>
  );
}
export default Footer;
