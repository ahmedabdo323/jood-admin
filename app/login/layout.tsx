"use client";

import { LocaleProvider } from "@/providers/locale-provider";
import { AntdProvider } from "@/providers/antd-provider";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LocaleProvider>
      <AntdProvider>{children}</AntdProvider>
    </LocaleProvider>
  );
}
