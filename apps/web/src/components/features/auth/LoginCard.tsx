import { useState } from 'react';
import { Card, Form, Input, Button, Typography, Alert } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { useMutation } from '@apollo/client';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LOGIN_MUTATION } from '@/graphql/mutations/auth';
import { useAuth } from '@/hooks/useAuth';

interface LoginFormValues {
  usernameOrEmail: string;
  password: string;
}

export const LoginCard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loginMutation, { loading }] = useMutation(LOGIN_MUTATION);

  const onFinish = async (values: LoginFormValues) => {
    setErrorMsg(null);
    try {
      const { data } = await loginMutation({ variables: values });
      if (!data?.login) throw new Error(t('login.loginFailed'));
      login(data.login.token, data.login.profile);
      navigate('/mycompos');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('login.loginFailed'));
    }
  };

  return (
    <Card style={{ maxWidth: 400, margin: '0 auto' }}>
      <Typography.Title level={2}>{t('login.title')}</Typography.Title>
      <Form<LoginFormValues> layout="vertical" onFinish={onFinish} disabled={loading}>
        <Form.Item
          name="usernameOrEmail"
          rules={[{ required: true, message: t('validation.usernameOrEmailRequired') }]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder={t('login.usernameOrEmail')}
            size="large"
          />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[{ required: true, message: t('validation.passwordRequired') }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder={t('login.password')}
            size="large"
          />
        </Form.Item>
        {errorMsg && <Alert type="error" message={errorMsg} style={{ marginBottom: 16 }} />}
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            {t('login.submit')}
          </Button>
        </Form.Item>
        <Typography.Text>
          {t('login.noAccount')} <Link to="/register">{t('common.signUp')}</Link>
        </Typography.Text>
      </Form>
    </Card>
  );
};
