import { useMember } from "../account";
import { Link, usePreferences } from "../state";
import { SignInProviders } from "./SignInProviders";

export default function HeaderAccount() {
  const { t } = usePreferences();
  const { user, loading } = useMember();
  return (
    <>
      {loading ? (
        <p role="status">{t("loading")}</p>
      ) : user ? null : (
        <SignInProviders />
      )}
      <Link className="text-link" href="/profile">
        {t("profile")}
      </Link>
    </>
  );
}
