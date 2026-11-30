import { z } from "zod";
import { readStoredList } from "./travel.ts";

const signupEmail = z.email().max(254);

export function storeSignup(
  email: string,
  storage: Pick<Storage, "getItem" | "setItem">,
) {
  const checked = signupEmail.safeParse(email.trim().toLowerCase());
  if (!checked.success) return "invalidEmail";
  try {
    const key = "wayfarer:newsletter";
    const existing = readStoredList(key, storage);
    if (existing.includes(checked.data)) return "duplicate";
    storage.setItem(key, JSON.stringify([...existing, checked.data]));
    return "subscribed";
  } catch {
    return "storageError";
  }
}
