import { createContext } from 'react';
import type { ProfileFieldsFragment } from '@/graphql/generated/graphql';

export type AuthProfile = ProfileFieldsFragment;

export interface AuthContextValue {
  profile: AuthProfile | null;
  loading: boolean;
  login: (token: string, profile: AuthProfile) => void;
  logout: () => void;
  refetch: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
