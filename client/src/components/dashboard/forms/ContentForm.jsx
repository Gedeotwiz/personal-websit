import { useState } from "react";
import { GButton, GInput, GText, GTextarea } from "../../share";

export default function ContentForm({
  title,
  fields,
  initialValue,
  onSubmit,
  onCancel,
}) {
  const initial = Object.fromEntries(
    fields.map((field) => [
      field.name,
      initialValue?.[field.name] ??
        field.defaultValue ??
        (field.type === "checkbox" ? false : ""),
    ]),
  );
  const [form, setForm] = useState(initial);

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="admin-editor" onSubmit={submit}>
      <div className="admin-editor-heading">
        <div>
          <span className="admin-kicker">CONTENT EDITOR</span>
          <h2>
            {initialValue ? "Edit" : "New"} {title}
          </h2>
        </div>
        <GButton
          aria-label="Close editor"
          className="admin-close"
          onClick={onCancel}
        >
          ×
        </GButton>
      </div>
      <div className="admin-form-grid">
        {fields.map((field) => (
          <label
            key={field.name}
            className={`admin-field${field.type === "textarea" ? " admin-field-wide" : ""}${field.type === "checkbox" ? " admin-field-check" : ""}`}
          >
            {field.type === "checkbox" ? (
              <>
                <GInput
                  type="checkbox"
                  checked={Boolean(form[field.name])}
                  onChange={(event) => update(field.name, event.target.checked)}
                />
                <span>{field.label}</span>
              </>
            ) : (
              <>
                <GText as="span">
                  {field.label}
                  {field.required && <i> *</i>}
                </GText>
                {field.type === "textarea" ? (
                  <GTextarea
                    rows={field.rows}
                    value={form[field.name] || ""}
                    onChange={(event) => update(field.name, event.target.value)}
                    required={field.required}
                  />
                ) : (
                  <GInput
                    type={field.type || "text"}
                    value={form[field.name] ?? ""}
                    onChange={(event) => update(field.name, event.target.value)}
                    placeholder={field.placeholder || ""}
                    required={field.required}
                  />
                )}
              </>
            )}
          </label>
        ))}
      </div>
      <div className="admin-editor-actions">
        <GButton className="admin-button-secondary" onClick={onCancel}>
          Cancel
        </GButton>
        <GButton className="admin-button-primary" type="submit">
          {initialValue ? "Save changes" : `Save ${title}`}
        </GButton>
      </div>
    </form>
  );
}
