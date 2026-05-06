"use client";

import React from "react";
import { Collapse, Typography } from "antd";
import { MinusCircleOutlined, PlusCircleOutlined } from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";

export interface SupportFaqItem {
  id: string;
  question: string;
  answer: string;
  updatedAt: string;
}

interface SupportFaqListProps {
  items: SupportFaqItem[];
  defaultActiveKey?: string[];
}

export function SupportFaqList({
  items,
  defaultActiveKey = ["1"],
}: SupportFaqListProps) {
  const { t } = useLocale();

  return (
    <Collapse
      bordered={false}
      defaultActiveKey={defaultActiveKey}
      expandIconPosition="start"
      style={{ background: "transparent" }}
      expandIcon={({ isActive }) =>
        isActive ? (
          <MinusCircleOutlined style={{ color: "#6b7280" }} />
        ) : (
          <PlusCircleOutlined style={{ color: "#6b7280" }} />
        )
      }
      items={items.map((item) => ({
        key: item.id,
        label: (
          <Typography.Text style={{ fontSize: 18, color: "#111827" }}>
            {item.question}
          </Typography.Text>
        ),
        styles: {
          header: {
            paddingBlock: 18,
            paddingInline: 12,
          },
          body: {
            paddingInline: 12,
            paddingBottom: 18,
          },
        },
        children: (
          <div>
            <Typography.Paragraph
              style={{
                marginBottom: 16,
                color: "#374151",
                lineHeight: 1.9,
              }}
            >
              {item.answer}
            </Typography.Paragraph>
            <Typography.Text style={{ color: "#9ca3af", fontSize: 12 }}>
              {t("support.faq.updatedAt", { date: item.updatedAt })}
            </Typography.Text>
          </div>
        ),
      }))}
    />
  );
}
