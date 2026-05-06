"use client";

import { Layout } from "antd";
import { useLocale } from "@/providers/locale-provider";

const { Footer } = Layout;

export function AppFooter() {
  const { t } = useLocale();

  return (
    <Footer
      style={{
        background: "#f2f2f2",
        borderTop: "1px solid #e6e6e6",
        padding: "10px 24px",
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
