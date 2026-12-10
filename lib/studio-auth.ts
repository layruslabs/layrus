import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "layrus_studio";
const COOKIE_PATH = "/studio";
const SESSION_MESSAGE = "layrus-brand-studio:v1";
const SESSION_MAX_AGE = 60 * 60 * 2;

/**
 * The password is the signing key as well as the gate. Changing it invalidates
 * every existing session, which is the behaviour we want for a shared studio
 * password. Use a long random value in Vercel, not a memorable one.
 */
function studioPassword(): string {
  return process.env.STUDIO_PASSWORD ?? "";
}

export function studioConfigured(): boolean {
  return studioPassword().length > 0;
}

function sessionToken(secret: string): string {
  const issued = Date.now().toString(36);
  const signature = createHmac("sha256", secret)
    .update(`${SESSION_MESSAGE}:${issued}`)
    .digest("hex");
  return `${issued}.${signature}`;
}

function validSessionToken(token: string, secret: string): boolean {
  const [issued, signature] = token.split(".");
  if (!issued || !signature) return false;

  const expected = createHmac("sha256", secret)
    .update(`${SESSION_MESSAGE}:${issued}`)
    .digest("hex");
  if (!same(signature, expected)) return false;

  const issuedAt = Number.parseInt(issued, 36);
  const age = Date.now() - issuedAt;
  return Number.isFinite(age) && age >= 0 && age <= SESSION_MAX_AGE * 1000;
}

function same(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function verifyStudioPassword(value: string): boolean {
  const password = studioPassword();
  if (!password) return false;
  return same(value, password);
}

export async function isStudioAuthed(): Promise<boolean> {
  const password = studioPassword();
  if (!password) return false;

  const token = (await cookies()).get(COOKIE)?.value;
  return Boolean(token) && validSessionToken(token!, password);
}

export async function createStudioSession(): Promise<void> {
  const password = studioPassword();
  if (!password) throw new Error("STUDIO_PASSWORD is not set");

  (await cookies()).set(COOKIE, sessionToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroyStudioSession(): Promise<void> {
  (await cookies()).set(COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: 0,
  });
}
