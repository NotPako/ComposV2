import type { ThemeConfig } from 'antd';

const FONT_FAMILY =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

export const theme: ThemeConfig = {
  token: {
    colorPrimary: '#1652F0',
    colorInfo: '#1652F0',
    colorLink: '#1652F0',
    colorLinkHover: '#0E3FC9',
    colorLinkActive: '#0A31A3',
    colorText: '#0A0E1A',
    colorTextSecondary: '#4B5374',
    colorTextTertiary: '#8C94AE',
    colorBgBase: '#FFFFFF',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#FFFFFF',
    colorBorder: '#E4E7EF',
    colorBorderSecondary: '#EEF0F6',
    borderRadius: 8,
    borderRadiusLG: 12,
    borderRadiusSM: 6,
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    fontSizeHeading1: 40,
    fontSizeHeading2: 28,
    fontSizeHeading3: 22,
    fontSizeHeading4: 18,
    controlHeight: 40,
    controlHeightLG: 48,
    controlHeightSM: 32,
    boxShadow: '0 4px 12px rgba(10, 14, 26, 0.08)',
    boxShadowSecondary: '0 1px 2px rgba(10, 14, 26, 0.04)',
    motionDurationFast: '150ms',
    motionDurationMid: '250ms',
    motionDurationSlow: '400ms',
  },
  components: {
    Layout: {
      bodyBg: '#FFFFFF',
      headerBg: '#FFFFFF',
      headerHeight: 64,
      headerPadding: '0 24px',
    },
    Button: {
      fontWeight: 600,
      primaryShadow: '0 4px 12px rgba(22, 82, 240, 0.24)',
    },
    Card: {
      borderRadiusLG: 16,
      paddingLG: 32,
      boxShadowTertiary: '0 4px 12px rgba(10, 14, 26, 0.06)',
    },
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: 'transparent',
      itemColor: '#4B5374',
      itemSelectedColor: '#1652F0',
      itemHoverColor: '#1652F0',
      horizontalItemSelectedColor: '#1652F0',
      horizontalItemHoverColor: '#1652F0',
      activeBarBorderWidth: 2,
    },
    Input: {
      controlHeight: 44,
      borderRadius: 10,
    },
    Select: {
      controlHeight: 44,
      borderRadius: 10,
    },
    Modal: {
      borderRadiusLG: 16,
    },
    Typography: {
      titleMarginTop: 0,
      titleMarginBottom: '0.4em',
      fontWeightStrong: 700,
    },
  },
};
