import { Select, Grid } from 'antd';
import { GlobalOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '@/i18n';

const { useBreakpoint } = Grid;

export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const screens = useBreakpoint();
  const isCompact = !screens.md;
  const current = (i18n.resolvedLanguage ?? 'en') as SupportedLanguage;

  const options = SUPPORTED_LANGUAGES.map((code) => ({
    value: code,
    label: isCompact
      ? code.toUpperCase()
      : t(`language.${code === 'en' ? 'english' : 'spanish'}`),
  }));

  return (
    <Select
      size="small"
      value={current}
      onChange={(value: SupportedLanguage) => void i18n.changeLanguage(value)}
      options={options}
      suffixIcon={<GlobalOutlined />}
      style={{ minWidth: isCompact ? 64 : 110 }}
      aria-label={t('language.label')}
    />
  );
};
