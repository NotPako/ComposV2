import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { Spin } from 'antd';
import { useAuth } from '@/hooks/useAuth';

export const RequireAuth = () => {
  const { profile, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spin style={{ display: 'block', margin: '64px auto' }} />;
  if (!profile) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
};
