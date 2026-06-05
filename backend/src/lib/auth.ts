import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export type JwtPayload = { userId: string };

export async function hashPassword(pass: string) {
  return bcrypt.hash(pass, 10);
}

export async function verifyPassword(pass: string, hashPass: string) {
  return bcrypt.compare(pass, hashPass);
}

export function signJwt(payload: jwt.JwtPayload) {
  if (!process.env.JWT_SECRET) {
    throw new Error("[Vendata Auth] FATAL: JWT_SECRET environment variable is missing.");
  }
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

export function verifyJwt(token: string): JwtPayload {
  if (!process.env.JWT_SECRET) {
    throw new Error("[Vendata Auth] FATAL: JWT_SECRET environment variable is missing.");
  }
  return jwt.verify(token, process.env.JWT_SECRET) as JwtPayload;
}