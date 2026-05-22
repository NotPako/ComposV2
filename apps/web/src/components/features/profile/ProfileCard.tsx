import { useState } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Avatar,
  Modal,
  Space,
  Select,
  Row,
  Col,
} from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { useProfileMutations } from '@/hooks/useProfileMutations';
import { useInstrumentOptions } from '@/hooks/useInstrumentOptions';
import type { Instrument } from '@/graphql/generated/graphql';

interface ProfileFormValues {
  email: string;
  password?: string;
  passwordConfirm?: string;
  avatar?: string;
  instrument?: Instrument;
}

export const ProfileCard = () => {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const { updateProfile, deleteAccount, loading } = useProfileMutations();
  const instrumentOptions = useInstrumentOptions();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [form] = Form.useForm<ProfileFormValues>();
  const avatarPreview = Form.useWatch('avatar', form) ?? profile?.avatar;

  if (!profile) return null;

  const onFinish = async (values: ProfileFormValues) => {
    await updateProfile({
      email: values.email !== profile.email ? values.email : undefined,
      password: values.password || undefined,
      avatar: values.avatar !== profile.avatar ? values.avatar : undefined,
      instrument:
        values.instrument && values.instrument !== profile.instrument
          ? values.instrument
          : undefined,
    });
    form.resetFields(['password', 'passwordConfirm']);
  };

  return (
    <Card style={{ maxWidth: 720, margin: '0 auto' }}>
      <Row gutter={32}>
        <Col xs={24} md={8}>
          <Space direction="vertical" align="center" style={{ width: '100%' }}>
            <Avatar size={160} src={avatarPreview} />
            <Typography.Title level={3} style={{ margin: 0 }}>
              {profile.username}
            </Typography.Title>
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={() => setConfirmOpen(true)}
              loading={loading}
            >
              {t('profile.deleteAccount')}
            </Button>
          </Space>
        </Col>
        <Col xs={24} md={16}>
          <Form<ProfileFormValues>
            form={form}
            layout="vertical"
            initialValues={{
              email: profile.email,
              avatar: profile.avatar ?? '',
              instrument: profile.instrument ?? undefined,
            }}
            onFinish={onFinish}
            disabled={loading}
          >
            <Form.Item
              label={t('profile.email')}
              name="email"
              rules={[
                { required: true, message: t('validation.emailRequired') },
                { type: 'email', message: t('validation.emailInvalid') },
              ]}
            >
              <Input size="large" />
            </Form.Item>

            <Form.Item
              label={t('profile.newPassword')}
              name="password"
              rules={[
                { pattern: /^[A-Za-z0-9]{8,}$/, message: t('validation.passwordPattern') },
              ]}
            >
              <Input.Password
                size="large"
                placeholder={t('profile.newPasswordPlaceholder')}
              />
            </Form.Item>

            <Form.Item
              label={t('profile.confirmNewPassword')}
              name="passwordConfirm"
              dependencies={['password']}
              rules={[
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!getFieldValue('password') || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error(t('validation.passwordsDontMatch')));
                  },
                }),
              ]}
            >
              <Input.Password size="large" />
            </Form.Item>

            <Form.Item label={t('profile.avatarUrl')} name="avatar">
              <Input size="large" placeholder="https://..." />
            </Form.Item>

            <Form.Item label={t('profile.instrument')} name="instrument">
              <Select size="large" options={instrumentOptions} allowClear />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                {t('profile.save')}
              </Button>
            </Form.Item>
          </Form>
        </Col>
      </Row>

      <Modal
        title={t('profile.deleteConfirmTitle')}
        open={confirmOpen}
        okText={t('common.delete')}
        cancelText={t('common.cancel')}
        okButtonProps={{ danger: true }}
        confirmLoading={loading}
        onOk={async () => {
          await deleteAccount();
          setConfirmOpen(false);
        }}
        onCancel={() => setConfirmOpen(false)}
      >
        <p>{t('profile.deleteConfirmBody')}</p>
      </Modal>
    </Card>
  );
};
