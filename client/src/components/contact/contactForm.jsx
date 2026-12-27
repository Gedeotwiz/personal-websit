import { useState } from "react";

const initialForm = { name: "", email: "", subject: "Hire me!", message: "" };

export default function ContactForm({ recipientEmail }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setStatus("");
  }

  function submitForm(event) {
    event.preventDefault();
    if (!recipientEmail) {
      setStatus("Contact email is not set yet. Please use the email link above when it is added.");
      return;
    }

    const subject = `${form.subject} — ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app is opening with your message.");
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <div className="contact-form-heading">
        <h2>Send a message</h2>
        <p>Fields marked with * are required.</p>
      </div>
      <div className="contact-form-grid">
        <label>
          Name *
          <input name="name" type="text" autoComplete="name" value={form.name} onChange={updateField} required maxLength={100} />
        </label>
        <label>
          Email *
          <input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required maxLength={254} />
        </label>
        <label className="contact-subject-field">
          Subject *
          <select name="subject" value={form.subject} onChange={updateField} required>
            <option>Hire me!</option>
            <option>Need help?</option>
            <option>General question</option>
          </select>
        </label>
        <label className="contact-message-field">
          Message *
          <textarea name="message" rows={6} value={form.message} onChange={updateField} required maxLength={5000} />
        </label>
      </div>
      <div className="contact-submit-row">
        <p className="contact-form-status" role="status">{status}</p>
        <button className="button button-bright contact-submit" type="submit">
          Send message <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
