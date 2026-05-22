import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '@/env.js';

export interface JwtPayload {
  sub: string;
  username: string;
}

export const signToken = (payload: JwtPayload): string => {
  const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'] };
  return jwt.sign(payload, env.jwtSecret, options);
};

export const verifyToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, env.jwtSecret) as JwtPayload;
  } catch {
    return null;
  }
};
