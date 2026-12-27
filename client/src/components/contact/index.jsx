import ContactForm from "./contactForm";

const contactInfo = {
  phone: import.meta.env.VITE_CONTACT_PHONE || "",
  email: import.meta.env.VITE_CONTACT_EMAIL || "",
  location: "Kigali, Rwanda",
};

export default function Contact() {
  return (
    <section className="contact-page section-wrap" id="contact" aria-labelledby="contact-page-title">
      <div className="contact-page-heading">
        <div>
          <h1 id="contact-page-title">Let’s make<br /><em>good things happen.</em></h1>
          <p>Have a project, a question, or an idea to explore? Send me a message.</p>
        </div>
        <span className="contact-page-stamp" aria-hidden="true">OPEN<br />TO TALK <b>✳</b></span>
      </div>

      <div className="contact-page-grid">
        <aside className="contact-details" aria-label="Contact details">
          <p className="contact-details-label">CONTACT DETAILS</p>
          {contactInfo.email && (
            <a className="contact-detail" href={`mailto:${contactInfo.email}`}>
              <span className="contact-detail-icon" aria-hidden="true">@</span>
              <span><small>EMAIL</small><strong>{contactInfo.email}</strong></span>
              <span className="contact-detail-arrow" aria-hidden="true">↗</span>
            </a>
          )}
          {contactInfo.phone && (
            <a className="contact-detail" href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}>
              <span className="contact-detail-icon" aria-hidden="true">⌕</span>
              <span><small>PHONE</small><strong>{contactInfo.phone}</strong></span>
              <span className="contact-detail-arrow" aria-hidden="true">↗</span>
            </a>
          )}
          <div className="contact-detail">
            <span className="contact-detail-icon" aria-hidden="true">⌖</span>
            <span><small>CURRENT LOCATION</small><strong>{contactInfo.location}</strong></span>
          </div>
          <div className="contact-details-note">
            <span className="status-dot" aria-hidden="true" />
            Open to remote and international opportunities.
          </div>
        </aside>

        <ContactForm recipientEmail={contactInfo.email} />
      </div>
    </section>
  );
}
