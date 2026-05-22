import type { Request } from 'express';
import { verifyToken, type JwtPayload } from '@/auth/jwt.js';

export interface GraphQLContext {
  user: JwtPayload | null;
}

export const buildContext = async ({ req }: { req: Request }): Promise<GraphQLContext> => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return { user: null };
  const token = header.slice('Bearer '.length);
  return { user: verifyToken(token) };
};

export const requireAuth = (ctx: GraphQLContext): JwtPayload => {
  if (!ctx.user) throw new Error('Unauthenticated');
  return ctx.user;
};
