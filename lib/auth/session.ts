import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_DAYS, signToken, verifyToken } from "@/lib/auth/token";

export async function createSession(adminId: number) {
  const token = await signToken(adminId);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function deleteSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getSession() {
  const store = await cookies();
  return verifyToken(store.get(SESSION_COOKIE)?.value);
}