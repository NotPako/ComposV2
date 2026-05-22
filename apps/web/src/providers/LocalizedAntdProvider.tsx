import type { ReactNode } from 'react';
import { ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import esES from 'antd/locale/es_ES';
import { useTranslation } from 'react-i18next';
import { theme } from '@/styles/theme';

const antdLocales = {
  en: enUS,
  es: esES,
} as const;

interface Props {
  children: ReactNode;
}

export const LocalizedAntdProvider = ({ children }: Props) => {
  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage ?? 'en') as keyof typeof antdLocales;
  const locale = antdLocales[lang] ?? enUS;

  return (
    <ConfigProvider theme={theme} locale={locale}>
      {children}
    </ConfigProvider>
  );
};
