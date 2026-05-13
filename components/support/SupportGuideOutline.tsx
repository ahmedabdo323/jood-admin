"use client";

import React, { useMemo, useState } from "react";
import { Collapse, Typography } from "antd";
import { DownOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";

export interface SupportGuideSectionItem {
  id: string;
  order: string;
  label: string;
}

export interface SupportGuideSection {
  id: string;
  order: string;
  title: string;
  items: SupportGuideSectionItem[];
}

interface SupportGuideOutlineProps {
  sections: SupportGuideSection[];
  defaultActiveSectionIds?: string[];
}

export function SupportGuideOutline({
  sections,
  defaultActiveSectionIds = ["section-4"],
}: SupportGuideOutlineProps) {
  const { direction } = useLocale();
  const [activeSectionIds, setActiveSectionIds] = useState<string[]>(
    defaultActiveSectionIds,
  );

  const firstItemId = useMemo(
    () => sections[0]?.items[0]?.id ?? "",
    [sections],
  );
  const [selectedItemId, setSelectedItemId] = useState<string>(firstItemId);

  return (
    <Collapse
      bordered={false}
      activeKey={activeSectionIds}
      onChange={(keys) =>
        setActiveSectionIds(
          Array.isArray(keys) ? keys.map(String) : [String(keys)],
        )
      }
      style={{ background: "transparent" }}
      items={sections.map((section) => ({
        key: section.id,
        label: (
          <Typography.Text style={{ color: "#1f3556", fontWeight: 700 }}>
            {section.order}. {section.title}
          </Typography.Text>
        ),
        extra: activeSectionIds.includes(section.id) ? (
          <DownOutlined style={{ color: "#5b6b84", fontSize: 11 }} />
        ) : direction === "rtl" ? (
          <LeftOutlined style={{ color: "#5b6b84", fontSize: 11 }} />
        ) : (
          <RightOutlined style={{ color: "#5b6b84", fontSize: 11 }} />
        ),
        showArrow: false,
        styles: {
          header: {
            paddingBlock: 14,
            paddingInline: 16,
            background: "#f1f1f1",
            borderBottom: "1px solid #ececec",
          },
          body: {
            padding: 0,
            background: "#f6f6f6",
          },
        },
        children: (
          <div>
            {section.items.map((item) => {
              const isSelected = selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItemId(item.id)}
                  style={{
                    width: "100%",
                    border: 0,
                    background: "transparent",
                    textAlign: "start",
                    cursor: "pointer",
                    paddingBlock: 12,
                    paddingInline: 24,
                    color: isSelected ? "#6f7f99" : "#7f8da3",
                    fontWeight: isSelected ? 700 : 600,
                    borderInlineEnd:
                      isSelected && direction === "rtl"
                        ? "3px solid #1fb7b7"
                        : "none",
                    borderInlineStart:
                      isSelected && direction === "ltr"
                        ? "3px solid #1fb7b7"
                        : "none",
                  }}
                >
                  {item.order} {item.label}
                </button>
              );
            })}
          </div>
        ),
      }))}
    />
  );
}
