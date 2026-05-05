'use client';

import React, { useEffect, useState } from 'react';
import { ConfigProvider, App, theme } from 'antd';
import arEG from 'antd/locale/ar_EG';
import enUS from 'antd/locale/en_US';
import { useLocale } from './locale-provider';
import {
  applyWebsiteCssVariables,
  loadAssociationTheme,
  THEME_UPDATE_EVENT,
} from '@/lib/association-theme';

export function AntdProvider({ children }: { children: React.ReactNode }) {
  const { locale, direction } = useLocale();
  const [colorPrimary, setColorPrimary] = useState('#13b8bc');

  useEffect(() => {
    const apply = () => {
      const t = loadAssociationTheme();
      setColorPrimary(t.dashboardPrimary);
      applyWebsiteCssVariables(t);
    };
    apply();
    window.addEventListener(THEME_UPDATE_EVENT, apply);
    window.addEventListener('storage', apply);
    return () => {
      window.removeEventListener(THEME_UPDATE_EVENT, apply);
      window.removeEventListener('storage', apply);
    };
  }, []);

  return (
    <ConfigProvider
      direction={direction}
      locale={locale === 'ar' ? arEG : enUS}
      theme={{
        token: {
          colorPrimary,
          borderRadius: 6,
          fontFamily:
            locale === 'ar'
              ? "'Cairo', sans-serif"
              : "'Inter', sans-serif",
        },
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <App>{children}</App>
    </ConfigProvider>
  );
}
