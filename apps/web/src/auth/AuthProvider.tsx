import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useApolloClient, useQuery } from '@apollo/client';
import { ME_QUERY } from '@/graphql/queries/me';
import { clearToken, getToken, setToken } from '@/utils/auth';
import {
  AuthContext,
  type AuthContextValue,
  type AuthProfile,
} from '@/auth/AuthContext';

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const apolloClient = useApolloClient();
  const [profile, setProfile] = useState<AuthProfile | null>(null);
  const hasToken = !!getToken();

  const {
    data,
    loading: meLoading,
    refetch: refetchMe,
  } = useQuery(ME_QUERY, { skip: !hasToken });

  useEffect(() => {
    if (data?.me) setProfile(data.me);
  }, [data]);

  const login = useCallback((token: string, nextProfile: AuthProfile) => {
    setToken(token);
    setProfile(nextProfile);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setProfile(null);
    void apolloClient.resetStore();
  }, [apolloClient]);

  const refetch = useCallback(async () => {
    await refetchMe();
  }, [refetchMe]);

  const value = useMemo<AuthContextValue>(
    () => ({
      profile,
      loading: hasToken && meLoading,
      login,
      logout,
      refetch,
    }),
    [profile, hasToken, meLoading, login, logout, refetch],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
