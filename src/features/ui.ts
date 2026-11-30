import { usePreferences } from "../state";
import { localize } from "../data";
export function useText() {
  const { language } = usePreferences();
  return (en: string, es: string, uk: string) =>
    localize([en, es, uk], language);
}
