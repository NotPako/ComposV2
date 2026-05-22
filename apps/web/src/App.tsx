import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layouts/AppLayout';
import { RequireAuth } from '@/components/common/RequireAuth';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';

export const App = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/explore" element={<PlaceholderPage titleKey="nav.explore" />} />

        <Route element={<RequireAuth />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/mycompos" element={<PlaceholderPage titleKey="nav.myCompos" />} />
          <Route path="/create" element={<PlaceholderPage titleKey="nav.create" />} />
        </Route>
      </Route>
    </Routes>
  );
};
