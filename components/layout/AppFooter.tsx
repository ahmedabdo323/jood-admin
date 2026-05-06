"use client";

import { Layout } from "antd";
import { useLocale } from "@/providers/locale-provider";

const { Footer } = Layout;

export function AppFooter() {
  const { t } = useLocale();

  return (
    <Footer
      style={{
        background: "white",
        borderTop: "1px solid #f0f0f0",
        padding: "14px 24px",
        fontSize: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>{t("layout.footer.supportContact")}</span>
        <span>{t("layout.footer.privacyPolicy")}</span>
      </div>
    </Footer>
  );
}
