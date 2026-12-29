import { GButton,GContainer, GInput } from "../../share";

export default function LoginForm({ onSubmit, onForgotPassword, values, onFieldChange }) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <label htmlFor="login-identity">Email or phone number</label>
      <GInput
        id="login-identity"
        name="identity"
        value={values.identity}
        onChange={(event) => onFieldChange("identity", event.target.value)}
        type="text"
        autoComplete="username"
        placeholder="Email or phone number"
        required
      />

      <GContainer className="auth-password-label">
        <label htmlFor="login-password">Password</label>
        <GButton className="auth-text-button" onClick={onForgotPassword}>
          Forgot password?
        </GButton>
      </GContainer>
      <GInput
        id="login-password"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        minLength={8}
        required
      />
      <GButton className="auth-submit" type="submit">
        Log in <span aria-hidden="true">↗</span>
      </GButton>
    </form>
  );
}
