import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GButton, GContainer,GHeader, GText } from "../share";
import LoginForm from "./forms/LoginForm";
import SignupForm from "./forms/SignupForm";


const AUTH_DRAFT_KEY = "sixcode-auth-draft";

function saveAuthDraft(draft) {
  try {
    localStorage.setItem(AUTH_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // The form remains usable when browser storage is unavailable.
  }
}

function readAuthDraft() {
  const emptyDraft = {
    mode: "login",
    values: {
      login: { identity: "" },
      signup: { name: "", email: "", phone: "" },
    },
  };

  try {
    const stored = JSON.parse(localStorage.getItem(AUTH_DRAFT_KEY));
    if (!stored || typeof stored !== "object") return emptyDraft;

    return {
      mode: stored.mode === "signup" ? "signup" : "login",
      values: {
        login: { identity: stored.values?.login?.identity ?? "" },
        signup: {
          name: stored.values?.signup?.name ?? "",
          email: stored.values?.signup?.email ?? "",
          phone: stored.values?.signup?.phone ?? "",
        },
      },
    };
  } catch {
    return emptyDraft;
  }
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="google-mark">
      <path
        fill="#4285F4"
        d="M19.6 10.23c0-.68-.06-1.33-.18-1.96H10v3.71h5.38a4.6 4.6 0 0 1-2 3.02v2.4h3.23c1.9-1.75 2.99-4.32 2.99-7.17Z"
      />
      <path
        fill="#34A853"
        d="M10 20c2.7 0 4.96-.9 6.61-2.44l-3.23-2.4c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H1.08v2.47A10 10 0 0 0 10 20Z"
      />
      <path
        fill="#FBBC05"
        d="M4.41 12a6.01 6.01 0 0 1 0-3.99V5.54H1.08a10 10 0 0 0 0 8.92L4.41 12Z"
      />
      <path
        fill="#EA4335"
        d="M10 3.89c1.47 0 2.79.5 3.83 1.51l2.87-2.87A9.57 9.57 0 0 0 10 0a10 10 0 0 0-8.92 5.54l3.33 2.47C5.2 5.65 7.4 3.89 10 3.89Z"
      />
    </svg>
  );
}

export default function Authentication() {
  const location = useLocation();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(readAuthDraft);
  const [notice, setNotice] = useState("");
  const { values } = draft;
  const isSignup = location.pathname === "/signup";

  function changeMode(nextMode) {
    const nextDraft = { ...draft, mode: nextMode };
    setDraft(nextDraft);
    saveAuthDraft(nextDraft);
    navigate(nextMode === "signup" ? "/signup" : "/login");
    setNotice("");
  }

  function changeField(form, field, value) {
    const nextDraft = {
      ...draft,
      values: {
        ...draft.values,
        [form]: { ...draft.values[form], [field]: value },
      },
    };
    setDraft(nextDraft);
    saveAuthDraft(nextDraft);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setNotice(
      isSignup
        ? "Your details are ready. Connect an authentication service to create your account."
        : "Your details are ready. Connect an authentication service to sign in.",
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-decoration auth-decoration-one" aria-hidden="true" />
      <div className="auth-decoration auth-decoration-two" aria-hidden="true" />

      <GContainer
        className={`auth-card${isSignup ? " auth-card-signup" : ""}`}
        aria-labelledby="auth-title"
      >
        <GText className="auth-eyebrow">
          <span /> YOUR NEXT CHAPTER STARTS HERE
        </GText>
        <GHeader id="auth-title">
          {isSignup ? "Create your account" : "Welcome back"}
        </GHeader>
        <GText className="auth-subtitle">
          {isSignup
            ? "Make a home for your ideas. It only takes a minute."
            : "Good to see you again. Let’s get you signed in."}
        </GText>

        {isSignup ? (
          <SignupForm
            key="signup"
            onSubmit={handleSubmit}
            values={values.signup}
            onFieldChange={(field, value) => changeField("signup", field, value)}
          />
        ) : (
          <LoginForm
            key="login"
            onSubmit={handleSubmit}
            values={values.login}
            onFieldChange={(field, value) => changeField("login", field, value)}
            onForgotPassword={() =>
              setNotice(
                "Password reset can be enabled when an authentication service is connected.",
              )
            }
          />
        )}

        {notice && (
          <GText className="auth-notice" role="status">
            {notice}
          </GText>
        )}
        <GContainer className="auth-divider">
          <span />
          or continue with
          <span />
        </GContainer>
        <GButton
          className="auth-google"
          onClick={() =>
            setNotice(
              "Google sign-in will be available when Google OAuth is configured.",
            )
          }
        >
          <GoogleMark /> Continue with Google
        </GButton>
        <GText className="auth-switch">
          {isSignup ? "Already have an account?" : "New around here?"}{" "}
          <GButton
            className="auth-text-button"
            onClick={() => changeMode(isSignup ? "login" : "signup")}
          >
            {isSignup ? "Log in" : "Create an account"}
          </GButton>
        </GText>
        <GText className="auth-terms">
          By continuing, you agree to our <a href="#terms">Terms</a> and{" "}
          <a href="#privacy">Privacy Policy</a>.
        </GText>
      </GContainer>
      <GText className="auth-footer">
        © {new Date().getFullYear()} Gedeon <span>·</span> Built for what’s
        next.
      </GText>
    </main>
  );
}
