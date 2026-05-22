import { useState } from 'react';
import { Card, Form, Input, Button, Typography, Alert, Select } from 'antd';
import { LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';
import { useMutation } from '@apollo/client';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { REGISTER_MUTATION } from '@/graphql/mutations/auth';
import { useAuth } from '@/hooks/useAuth';
import { useInstrumentOptions } from '@/hooks/useInstrumentOptions';
import type { Instrument } from '@/graphql/generated/graphql';

interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  passwordConfirm: string;
  instrument: Instrument;
}

const PASSWORD_PATTERN = /^[A-Za-z0-9]{8,}$/;

export const RegisterCard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const instrumentOptions = useInstrumentOptions();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [registerMutation, { loading }] = useMutation(REGISTER_MUTATION);

  const onFinish = async (values: RegisterFormValues) => {
    setErrorMsg(null);
    try {
      const { data } = await registerMutation({
        variables: {
          input: {
            username: values.username,
            email: values.email,
            password: values.password,
            instrument: values.instrument,
          },
        },
      });
      if (!data?.register) throw new Error(t('register.registerFailed'));
      login(data.register.token, data.register.profile);
      navigate('/mycompos');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('register.registerFailed'));
    }
  };

  return (
    <Card style={{ maxWidth: 480, margin: '0 auto' }}>
      <Typography.Title level={2}>{t('register.title')}</Typography.Title>
      <Form<RegisterFormValues> layout="vertical" onFinish={onFinish} disabled={loading}>
        <Form.Item
          name="username"
          rules={[
            { required: true, message: t('validation.usernameRequired') },
            { min: 3, message: t('validation.usernameMinLength') },
          ]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder={t('register.username')}
            size="large"
          />
        </Form.Item>
        <Form.Item
          name="email"
          rules={[
            { required: true, message: t('validation.emailRequired') },
            { type: 'email', message: t('validation.emailInvalid') },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder={t('register.email')} size="large" />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[
            { required: true, message: t('validation.passwordRequired') },
            { pattern: PASSWORD_PATTERN, message: t('validation.passwordPattern') },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder={t('register.password')}
            size="large"
          />
        </Form.Item>
        <Form.Item
          name="passwordConfirm"
          dependencies={['password']}
          rules={[
            { required: true, message: t('validation.passwordConfirmRequired') },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) return Promise.resolve();
                return Promise.reject(new Error(t('validation.passwordsDontMatch')));
              },
            }),
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder={t('register.confirmPassword')}
            size="large"
          />
        </Form.Item>
        <Form.Item
          name="instrument"
          rules={[{ required: true, message: t('validation.instrumentRequired') }]}
        >
          <Select
            placeholder={t('register.instrument')}
            size="large"
            options={instrumentOptions}
          />
        </Form.Item>
        {errorMsg && <Alert type="error" message={errorMsg} style={{ marginBottom: 16 }} />}
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            {t('register.submit')}
          </Button>
        </Form.Item>
        <Typography.Text>
          {t('register.haveAccount')} <Link to="/login">{t('common.logIn')}</Link>
        </Typography.Text>
      </Form>
    </Card>
  );
};
