// Staff login: email (the ID) and password.
import { useState } from "react";
import { login } from "../../api/client.js";
import Logo from "../../components/common/Logo.jsx";
import Field from "./components/Field.jsx";

export default function LoginPage({ onLogin }) {
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  async function submit(submitEvent) {
    submitEvent.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(submitEvent.currentTarget));
    setIsBusy(true);
    setError("");
    try {
      onLogin(await login(email, password));
    } catch (failure) {
      setError(failure.message);
      setIsBusy(false);
    }
  }

  return (
    <main className="adm-login">
      <form className="adm-card" onSubmit={submit}>
        <a className="logo adm-logo" href="/">
          <Logo />
          <span>Outdoor<br />Classroom</span>
        </a>
        <h1>Staff login</h1>
        <Field label="Email">
          <input name="email" type="email" autoComplete="username" required autoFocus />
        </Field>
        <Field label="Password">
          <input name="password" type="password" autoComplete="current-password" required />
        </Field>
        {error && <p className="adm-error" role="alert">{error}</p>}
        <button type="submit" className="dark-btn" disabled={isBusy}>{isBusy ? "Logging in…" : "Log in"}</button>
      </form>
    </main>
  );
}
