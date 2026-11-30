import { useState } from "react";
import { cloud, providers, signIn } from "../account";
import { usePreferences } from "../state";

const labels = {
  google: "Google",
  facebook: "Facebook",
  apple: "Apple",
} as const;

export function SignInProviders() {
  const { t } = usePreferences();
  const [working, setWorking] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!cloud) return <p className="form-hint">{t("setup")}</p>;
  return (
    <>
      <div className="provider-list">
        {providers.map((provider) => (
          <button
            type="button"
            className="button button-outline"
            key={provider}
            disabled={!cloud || working}
            onClick={async () => {
              setWorking(true);
              setFailed(false);
              try {
                await signIn(provider);
              } catch {
                setFailed(true);
                setWorking(false);
              }
            }}
          >
            {t("signIn")} {labels[provider]}
          </button>
        ))}
      </div>
      {failed && (
        <p role="status" className="form-feedback">
          {t("authFailed")}
        </p>
      )}
    </>
  );
}
