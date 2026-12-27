import ContactForm from "./contactForm";
import {
  GContainer,
  GHeader,
  GLink,
  GSection,
  GText,
} from "@/components/share";

const contactInfo = {
  phone: import.meta.env.VITE_CONTACT_PHONE || "+250783801966",
  email: import.meta.env.VITE_CONTACT_EMAIL || "gedeontwizerimana6@gmail.com",
  location: "Kigali, Rwanda",
};

export default function Contact() {
  return (
    <GSection
      className="contact-page section-wrap"
      id="contact"
      aria-labelledby="contact-page-title"
    >
      <GContainer className="contact-page-heading">
        <GContainer>
          <GHeader as="h1" id="contact-page-title">
            Let’s make
            <br />
            <em>good things happen.</em>
          </GHeader>
          <GText>
            Have a project, a question, or an idea to explore? Send me a
            message.
          </GText>
        </GContainer>
        <GText as="span" className="contact-page-stamp" aria-hidden="true">
          OPEN
          <br />
          TO TALK <b>✳</b>
        </GText>
      </GContainer>

      <GContainer className="contact-page-grid">
        <aside className="contact-details" aria-label="Contact details">
          <GText className="contact-details-label">CONTACT DETAILS</GText>
          {contactInfo.email && (
            <GLink
              className="contact-detail"
              href={`mailto:${contactInfo.email}`}
            >
              <GText
                as="span"
                className="contact-detail-icon"
                aria-hidden="true"
              >
                @
              </GText>
              <GText as="span">
                <small>EMAIL</small>
                <strong>{contactInfo.email}</strong>
              </GText>
              <GText
                as="span"
                className="contact-detail-arrow"
                aria-hidden="true"
              >
                ↗
              </GText>
            </GLink>
          )}
          {contactInfo.phone && (
            <GLink
              className="contact-detail"
              href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
            >
              <GText
                as="span"
                className="contact-detail-icon"
                aria-hidden="true"
              >
                ⌕
              </GText>
              <GText as="span">
                <small>PHONE</small>
                <strong>{contactInfo.phone}</strong>
              </GText>
              <GText
                as="span"
                className="contact-detail-arrow"
                aria-hidden="true"
              >
                ↗
              </GText>
            </GLink>
          )}
          <GContainer className="contact-detail">
            <GText as="span" className="contact-detail-icon" aria-hidden="true">
              ⌖
            </GText>
            <GText as="span">
              <small>CURRENT LOCATION</small>
              <strong>{contactInfo.location}</strong>
            </GText>
          </GContainer>
          <GContainer className="contact-details-note">
            <GText as="span" className="status-dot" aria-hidden="true" />
            Open to remote and international opportunities.
          </GContainer>
        </aside>

        <ContactForm recipientEmail={contactInfo.email} />
      </GContainer>
    </GSection>
  );
}
