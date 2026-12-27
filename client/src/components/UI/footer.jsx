import { GImage, GLink, GText } from "@/components/share";

const socialLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/Gedeotwiz" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/twizerimana-gedeon-151837326",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/tgjant.gedeon/",
  },
  { id: "figma", label: "Figma", href: "https://www.figma.com/@gedeotwiz" },
  { id: "expo", label: "Expo Go", href: "https://expo.dev/accounts/twigedeon" },
];

function SocialIcon({ name }) {
  if (name === "github") {
    return (
      <path d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.16c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.53-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.11 1.17a10.8 10.8 0 0 1 5.66 0c2.15-1.48 3.1-1.17 3.1-1.17.63 1.58.24 2.75.12 3.04.73.8 1.17 1.82 1.17 3.07 0 4.39-2.67 5.36-5.22 5.64.41.36.77 1.05.77 2.12v3.17c0 .3.21.66.79.55A11.3 11.3 0 0 0 12 .7Z" />
    );
  }
  if (name === "linkedin") {
    return (
      <>
        <path d="M4.5 8.5H1.2V22h3.3V8.5ZM2.85 6.65a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM22.8 14.25c0-4.06-2.17-5.95-5.07-5.95a4.38 4.38 0 0 0-3.94 2.16V8.5h-3.3V22h3.3v-7.12c0-1.88.36-3.7 2.69-3.7 2.3 0 2.33 2.15 2.33 3.82V22h3.3l.69-7.75Z" />
      </>
    );
  }
  if (name === "facebook") {
    return (
      <path d="M13.35 22v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.03.29-1.73 1.76-1.73h1.88V2.14c-.33-.04-1.48-.14-2.82-.14-2.79 0-4.7 1.7-4.7 4.83v2.49H6.32v3.56h3.15V22h3.88Z" />
    );
  }
  if (name === "figma") {
    return (
      <>
        <path d="M12 12a4 4 0 1 1 4-4h-4v4Z" />
        <path d="M8 12a4 4 0 1 1 4-4v4H8Z" />
        <path d="M8 12a4 4 0 1 0 4 4v-4H8Z" />
        <path d="M8 20a4 4 0 1 0 4-4v4H8Z" />
        <path d="M12 12a4 4 0 1 1 4 4h-4v-4Z" />
      </>
    );
  }
  return (
    <>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(30 12 12)" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.7"
        transform="rotate(-30 12 12)"
      />
      <circle cx="12" cy="12" r="1.5" />
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <GLink className="logo" to="/" aria-label="Gedeon home">
        <GImage className="footer-logo-image" src="/icon.png" alt="" />
        GEDEON
        <GText as="span" className="logo-period">
          .
        </GText>
      </GLink>
      <GText>DESIGNED WITH CARE · BUILT FOR EVERYONE</GText>
      <nav className="footer-socials" aria-label="Social media">
        {socialLinks.map((social) => {
          const icon = (
            <svg
              className={`footer-social-icon icon-${social.id}`}
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <SocialIcon name={social.id} />
            </svg>
          );
          return social.href ? (
            <GLink
              className="footer-social-link"
              href={social.href}
              key={social.id}
              aria-label={social.label}
              title={social.label}
              target="_blank"
              rel="noreferrer"
            >
              {icon}
            </GLink>
          ) : (
            <GText
              as="span"
              className="footer-social-link is-unlinked"
              key={social.id}
              aria-label={`${social.label} profile link not set`}
              title={`${social.label} profile link not set`}
            >
              {icon}
            </GText>
          );
        })}
      </nav>
      <GLink href="/#home">BACK TO TOP ↑</GLink>
      <GText as="small">
        ©{" "}
        <GText as="span" id="year">
          2026
        </GText>
        GEDEON
      </GText>
    </footer>
  );
}
export default Footer;
