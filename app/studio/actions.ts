"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { STUDIO_ASSETS } from "@/lib/studio-assets";
import {
  createStudioSession,
  destroyStudioSession,
  studioConfigured,
  verifyStudioPassword,
} from "@/lib/studio-auth";

type LoginState = { error: string } | undefined;

/**
 * Best-effort attempt limit, per instance, like the chat route.
 *
 * ponytail: module state means Vercel can run many instances, so this only
 * slows a script hitting one of them. The real protection is a long random
 * STUDIO_PASSWORD; the upgrade path is Vercel WAF rate limiting.
 */
const ATTEMPTS = new Map<string, { tokens: number; seen: number }>();
const CAPACITY = 6;
const REFILL_PER_MS = 1 / 120000; // one attempt every two minutes, sustained

function takeAttempt(ip: string): boolean {
  const now = Date.now();
  const bucket = ATTEMPTS.get(ip) ?? { tokens: CAPACITY, seen: now };
  bucket.tokens = Math.min(
    CAPACITY,
    bucket.tokens + (now - bucket.seen) * REFILL_PER_MS,
  );
  bucket.seen = now;
  if (ATTEMPTS.size > 5000) ATTEMPTS.clear();
  if (bucket.tokens < 1) {
    ATTEMPTS.set(ip, bucket);
    return false;
  }
  bucket.tokens -= 1;
  ATTEMPTS.set(ip, bucket);
  return true;
}

async function clientIp(): Promise<string> {
  const requestHeaders = await headers();
  return (
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    requestHeaders.get("x-real-ip") ??
    "unknown"
  );
}

function safeNext(value: string): string {
  if (value === "/studio") return value;
  return STUDIO_ASSETS.some((asset) => value === `/studio/assets/${asset.file}`)
    ? value
    : "/studio";
}

export async function login(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!studioConfigured()) {
    return { error: "The studio is not available right now." };
  }

  const ip = await clientIp();
  if (!takeAttempt(ip)) {
    return { error: "Too many attempts. Please wait a few minutes and try again." };
  }

  const password = String(formData.get("password") ?? "").slice(0, 200);
  if (!verifyStudioPassword(password)) {
    return { error: "Incorrect password." };
  }

  ATTEMPTS.delete(ip);
  await createStudioSession();
  redirect(safeNext(String(formData.get("next") ?? "/studio")));
}

export async function logout(): Promise<void> {
  await destroyStudioSession();
  redirect("/studio");
}
