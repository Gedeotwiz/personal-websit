import { GLink, GText } from "@/components/share";
function Footer() {
  return (
    <footer className="site-footer">
      <GLink className="logo" href="/">
        <GText as="span">G</GText> GEDEON
        <GText as="span" className="logo-period">
          .
        </GText>
      </GLink>
      <GText>DESIGNED WITH CARE · BUILT FOR EVERYONE</GText>
      <GLink href="#home">BACK TO TOP ↑</GLink>
      <small>
        ©{" "}
        <GText as="span" id="year">
          2026
        </GText>
        GEDEON
      </small>
    </footer>
  );
}
export default Footer;
