import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "development-only-secret-change-before-production");

export async function createSessionToken(user: { id: string; email: string; role: string }) {
  return new SignJWT({ email: user.email, role: user.role }).setProtectedHeader({ alg: "HS256" }).setSubject(user.id).setIssuedAt().setExpirationTime("8h").sign(secret);
}

export async function verifySessionToken(token: string) {
  try { return (await jwtVerify(token, secret)).payload; } catch { return null; }
}

