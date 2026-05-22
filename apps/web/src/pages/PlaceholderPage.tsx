import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import type { ParseKeys } from 'i18next';

interface Props {
  titleKey: ParseKeys;
}

export const PlaceholderPage = ({ titleKey }: Props) => {
  const { t } = useTranslation();
  return (
    <>
      <Typography.Title level={2}>{t(titleKey)}</Typography.Title>
      <Typography.Paragraph type="secondary">{t('placeholder.nextPhase')}</Typography.Paragraph>
    </>
  );
};
