import { Layout, Menu, Button, Space, Avatar, Spin, Dropdown, Grid } from 'antd';
import type { MenuProps } from 'antd';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { MenuOutlined, UserOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { useAuth } from '@/hooks/useAuth';
import styles from './AppLayout.module.css';

const { Header, Content } = Layout;
const { useBreakpoint } = Grid;

interface NavLink {
  key: string;
  to: string;
  label: string;
}

export const AppLayout = () => {
  const { t } = useTranslation();
  const { profile, loading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();
  const isCompact = !screens.md;

  const navLinks: NavLink[] = profile
    ? [
        { key: '/mycompos', to: '/mycompos', label: t('nav.myCompos') },
        { key: '/explore', to: '/explore', label: t('nav.explore') },
        { key: '/create', to: '/create', label: t('nav.create') },
      ]
    : [{ key: '/explore', to: '/explore', label: t('nav.explore') }];

  const menuItems: MenuProps['items'] = navLinks.map((link) => ({
    key: link.key,
    label: <Link to={link.to}>{link.label}</Link>,
  }));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const mobileDropdownItems: MenuProps['items'] = [
    ...navLinks.map((link) => ({
      key: link.key,
      label: <Link to={link.to}>{link.label}</Link>,
    })),
    { type: 'divider', key: 'div-auth' },
    ...(profile
      ? [
          { key: '/profile', label: <Link to="/profile">{t('nav.profile')}</Link> },
          { key: 'logout', label: t('common.logOut'), onClick: handleLogout },
        ]
      : [
          { key: '/login', label: <Link to="/login">{t('common.logIn')}</Link> },
          { key: '/register', label: <Link to="/register">{t('common.signUp')}</Link> },
        ]),
  ];

  const renderDesktopAuth = () => {
    if (loading) return <Spin size="small" />;
    if (profile) {
      return (
        <Space>
          <Link to="/profile">
            <Avatar src={profile.avatar} icon={<UserOutlined />} />
          </Link>
          <Button onClick={handleLogout}>{t('common.logOut')}</Button>
        </Space>
      );
    }
    return (
      <Space>
        <Link to="/login">
          <Button>{t('common.logIn')}</Button>
        </Link>
        <Link to="/register">
          <Button type="primary">{t('common.signUp')}</Button>
        </Link>
      </Space>
    );
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header className={styles.header}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true" />
          {t('common.appName')}
        </Link>

        {isCompact ? (
          <div className={styles.menu} />
        ) : (
          <Menu
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            className={styles.menu}
            style={{ borderBottom: 'none', background: 'transparent' }}
          />
        )}

        <LanguageSwitcher />

        {isCompact ? (
          <>
            {loading ? (
              <Spin size="small" />
            ) : profile ? (
              <Link to="/profile" aria-label={t('nav.profile')}>
                <Avatar src={profile.avatar} icon={<UserOutlined />} size="small" />
              </Link>
            ) : null}
            <Dropdown
              menu={{ items: mobileDropdownItems, selectedKeys: [location.pathname] }}
              placement="bottomRight"
              trigger={['click']}
            >
              <Button
                type="text"
                icon={<MenuOutlined />}
                aria-label={t('nav.openMenu')}
              />
            </Dropdown>
          </>
        ) : (
          renderDesktopAuth()
        )}
      </Header>
      <Content style={{ padding: 24 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};
