'use client';

import { LocaleProvider } from '@/providers/locale-provider';
import { AntdProvider } from '@/providers/antd-provider';
import { AppLayout } from '@/components/layout';

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <AntdProvider>
        <AppLayout>{children}</AppLayout>
      </AntdProvider>
    </LocaleProvider>
  );
}
