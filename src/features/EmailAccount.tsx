import { useState, type FormEvent } from "react";
import { cloud } from "../account";
import { useText } from "./ui";

export function EmailAccount({ signedIn }: { signedIn: boolean }) {
  const l = useText();
  const [mode, setMode] = useState<"login" | "register" | "recover">("login");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  if (!cloud) return null;
  const labels = {
    login: l("Sign in with email", "Entrar con correo", "Увійти з поштою"),
    register: l("Create account", "Crear cuenta", "Створити акаунт"),
    recover: l("Reset password", "Restablecer contraseña", "Відновити пароль"),
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cloud || pending) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const redirectTo = window.location.origin + "/profile";
    setPending(true);
    setStatus("");
    try {
      const response = signedIn
        ? await cloud.auth.updateUser({ password })
        : mode === "login"
          ? await cloud.auth.signInWithPassword({ email, password })
          : mode === "register"
            ? await cloud.auth.signUp({
                email,
                password,
                options: { emailRedirectTo: redirectTo },
              })
            : await cloud.auth.resetPasswordForEmail(email, {
                redirectTo: redirectTo + "?reset=1",
              });
      if (response.error) throw response.error;
      setStatus(
        !signedIn && mode !== "login"
          ? l(
              "Check your inbox for the next step.",
              "Revisa tu correo para continuar.",
              "Перевір пошту для наступного кроку.",
            )
          : l("Saved", "Guardado", "Збережено"),
      );
    } catch (e) {
      setStatus(
        e instanceof Error
          ? e.message
          : l("Please try again", "Vuelve a intentarlo", "Спробуй ще раз"),
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <details
      className="email-account"
      open={signedIn && location.search.includes("reset")}
    >
      <summary>{signedIn ? labels.recover : labels.login}</summary>
      {!signedIn && (
        <div className="studio-tabs">
          {(Object.keys(labels) as (keyof typeof labels)[]).map((key) => (
            <button
              type="button"
              key={key}
              aria-pressed={mode === key}
              onClick={() => {
                setMode(key);
                setStatus("");
              }}
            >
              {labels[key]}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={submit}>
        {!signedIn && (
          <label>
            Email
            <input required type="email" name="email" autoComplete="email" />
          </label>
        )}
        {(signedIn || mode !== "recover") && (
          <label>
            {l("Password", "Contraseña", "Пароль")}
            <input
              required
              minLength={8}
              type="password"
              name="password"
              autoComplete={
                !signedIn && mode === "login"
                  ? "current-password"
                  : "new-password"
              }
            />
          </label>
        )}
        <button className="button button-primary" disabled={pending}>
          {signedIn ? labels.recover : labels[mode]}
        </button>
        <p role="status">{status}</p>
      </form>
    </details>
  );
}
