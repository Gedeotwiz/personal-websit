import { GButton,GContainer, GInput } from "../../share";

export default function SignupForm({ onSubmit, values, onFieldChange }) {
  return (
    <form className="auth-form auth-form-signup" onSubmit={onSubmit}>
      <GContainer className="auth-field">
        <label htmlFor="signup-name">Full name</label>
        <GInput
          id="signup-name"
          name="name"
          value={values.name}
          onChange={(event) => onFieldChange("name", event.target.value)}
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
        />
      </GContainer>

      <GContainer className="auth-field">
        <label htmlFor="signup-phone">Phone number</label>
        <GInput
          id="signup-phone"
          name="phone"
          value={values.phone}
          onChange={(event) => onFieldChange("phone", event.target.value)}
          type="tel"
          autoComplete="tel"
          placeholder="+250 7XX XXX XXX"
          required
        />
      </GContainer>

      <GContainer className="auth-field auth-field-wide">
        <label htmlFor="signup-email">Email address</label>
        <GInput
          id="signup-email"
          name="email"
          value={values.email}
          onChange={(event) => onFieldChange("email", event.target.value)}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
      </GContainer>

      <GContainer className="auth-field auth-field-wide">
        <label htmlFor="signup-password">Password</label>
        <GInput
          id="signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          minLength={8}
          required
        />
        <p className="auth-hint">Use at least 8 characters.</p>
      </GContainer>

      <GButton className="auth-submit auth-field-wide" type="submit">
        Create account <span aria-hidden="true">↗</span>
      </GButton>
    </form>
  );
}
