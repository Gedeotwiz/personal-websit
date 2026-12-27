import { useEffect, useState } from "react";
import {
  GButton,
  GContainer,
  GHeader,
  GInput,
  GText,
  GTextarea,
} from "@/components/share";

const initialForm = { name: "", email: "", subject: "Hire me!", message: "" };
const draftStorageKey = "contact-form-draft";

function readSavedForm() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(draftStorageKey) || "null",
    );
    return saved && typeof saved === "object"
      ? { ...initialForm, ...saved }
      : initialForm;
  } catch {
    return initialForm;
  }
}

export default function ContactForm({ recipientEmail }) {
  const [form, setForm] = useState(readSavedForm);
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(draftStorageKey, JSON.stringify(form));
    } catch {
      // Keep the form usable when browser storage is disabled.
    }
  }, [form]);

  function updateField(event) {
    const updatedForm = { ...form, [event.target.name]: event.target.value };
    setForm(updatedForm);
    try {
      window.localStorage.setItem(draftStorageKey, JSON.stringify(updatedForm));
    } catch {
      // Keep the form usable when browser storage is disabled.
    }
    setStatus("");
  }

  function submitForm(event) {
    event.preventDefault();
    if (!recipientEmail) {
      setStatus(
        "Contact email is not set yet. Please use the email link above when it is added.",
      );
      return;
    }

    const subject = `${form.subject} — ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      window.localStorage.removeItem(draftStorageKey);
    } catch {
      // Sending can still continue when browser storage is disabled.
    }
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setForm(initialForm);
    setStatus("Your email app is opening with your message.");
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <GContainer className="contact-form-heading">
        <GHeader as="h2">Send a message</GHeader>
        <GText>Fields marked with * are required.</GText>
      </GContainer>
      <GContainer className="contact-form-grid">
        <label>
          Name *
          <GInput
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={updateField}
            required
            maxLength={100}
          />
        </label>
        <label>
          Email *
          <GInput
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={updateField}
            required
            maxLength={254}
          />
        </label>
        <label className="contact-subject-field">
          Subject *
          <select
            name="subject"
            value={form.subject}
            onChange={updateField}
            required
          >
            <option>Hire me!</option>
            <option>Need help?</option>
            <option>General question</option>
          </select>
        </label>
        <label className="contact-message-field">
          Message *
          <GTextarea
            name="message"
            rows={6}
            value={form.message}
            onChange={updateField}
            required
            maxLength={5000}
          />
        </label>
      </GContainer>
      <GContainer className="contact-submit-row">
        <GText className="contact-form-status" role="status">
          {status}
        </GText>
        <GButton className="button button-bright contact-submit" type="submit">
          Send message{" "}
          <GText as="span" aria-hidden="true">
            ↗
          </GText>
        </GButton>
      </GContainer>
    </form>
  );
}
