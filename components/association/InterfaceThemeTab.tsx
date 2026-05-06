'use client';

import React, { useEffect, useState } from 'react';
import { Card, ColorPicker, Space, Typography } from 'antd';
import { BarsOutlined, FileTextOutlined } from '@ant-design/icons';
import type { AssociationTheme } from '@/lib/association-theme';
import {
  DEFAULT_ASSOCIATION_THEME,
  loadAssociationTheme,
  saveAssociationTheme,
  THEME_UPDATE_EVENT,
} from '@/lib/association-theme';

const DASHBOARD_PRESETS = ['#13b8bc', '#6366f1', '#ea580c', '#16a34a', '#9333ea', '#0f172a'];

const SIDEBAR_PRESETS: { label: string; patch: Partial<AssociationTheme> }[] = [
  { label: 'افتراضي', patch: { sidebarBackground: '#ffffff', sidebarAccent: '#13b8bc', sidebarText: 'rgba(0, 0, 0, 0.88)' } },
  { label: 'داكن', patch: { sidebarBackground: '#0f172a', sidebarAccent: '#2dd4bf', sidebarText: '#e2e8f0' } },
  { label: 'أزرق', patch: { sidebarBackground: '#1e3a5f', sidebarAccent: '#38bdf8', sidebarText: '#f1f5f9' } },
];

function toHex(color: { toHexString: () => string }) {
  return color.toHexString();
}

function circleTrigger(hex: string) {
  return (
    <div
      role="presentation"
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: hex,
        border: '2px solid #e5e7eb',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)',
        cursor: 'pointer',
      }}
    />
  );
}

export function InterfaceThemeTab() {
  const [theme, setTheme] = useState<AssociationTheme>(DEFAULT_ASSOCIATION_THEME);

  useEffect(() => {
    setTheme(loadAssociationTheme());
    const sync = () => setTheme(loadAssociationTheme());
    window.addEventListener(THEME_UPDATE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(THEME_UPDATE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const patch = (partial: Partial<AssociationTheme>) => {
    setTheme(saveAssociationTheme(partial));
  };

  const presetSwatch = (hex: string) => {
    const selected = theme.dashboardPrimary.toLowerCase() === hex.toLowerCase();
    return (
      <button
        type="button"
        onClick={() => patch({ dashboardPrimary: hex })}
        aria-label={hex}
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: selected ? '2px solid #0f172a' : '2px solid #fff',
          boxShadow: selected ? '0 0 0 2px rgba(15, 23, 42, 0.25)' : '0 0 0 1px #e5e7eb',
          background: hex,
          cursor: 'pointer',
          padding: 0,
        }}
      />
    );
  };

  const accentIconColor = theme.dashboardPrimary;

  return (
    <Space direction="vertical" size={20} style={{ width: '100%' }}>
      <Card size="small" style={{ borderRadius: 12 }}>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Space align="start" size={12}>
            <FileTextOutlined style={{ fontSize: 22, color: accentIconColor, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <Typography.Title level={5} style={{ margin: 0 }}>
                ألوان لوحة المعلومات
              </Typography.Title>
              <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
                يمكنك اختيار الألوان الخاصة بلوحة المعلومات من خلال رابط تعديل بيانات الجمعية. أي تعديل هنا
                يُحفظ في المتصفح ويطبّق فوراً على لوحة المعلومات.
              </Typography.Paragraph>
            </div>
          </Space>
          <Space wrap size={10} align="center">
            {DASHBOARD_PRESETS.map((hex) => (
              <React.Fragment key={hex}>{presetSwatch(hex)}</React.Fragment>
            ))}
            <ColorPicker
              value={theme.dashboardPrimary}
              onChangeComplete={(c) => patch({ dashboardPrimary: toHex(c) })}
              presets={[{ label: 'لوحة المعلومات', colors: DASHBOARD_PRESETS }]}
            />
          </Space>
        </Space>
      </Card>

      <Card size="small" style={{ borderRadius: 12 }}>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Space align="start" size={12}>
            <BarsOutlined style={{ fontSize: 22, color: accentIconColor, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <Typography.Title level={5} style={{ margin: 0 }}>
                ألوان الشريط الجانبي
              </Typography.Title>
              <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
                تُحفظ في المتصفح وتُطبّق على خلفية القائمة، لون النص، ولون التمييز (العناصر المحددة والشعار).
              </Typography.Paragraph>
            </div>
          </Space>
          <Space wrap size={8}>
            {SIDEBAR_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => patch(preset.patch)}
                style={{
                  padding: '4px 12px',
                  borderRadius: 8,
                  border: '1px solid #e5e7eb',
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: 13,
                }}
              >
                {preset.label}
              </button>
            ))}
          </Space>
          <Space size={20} wrap align="end">
            <Space direction="vertical" size={6} align="center">
              <ColorPicker
                value={theme.sidebarBackground}
                onChangeComplete={(c) => patch({ sidebarBackground: toHex(c) })}
              >
                {circleTrigger(theme.sidebarBackground)}
              </ColorPicker>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                الخلفية
              </Typography.Text>
            </Space>
            <Space direction="vertical" size={6} align="center">
              <ColorPicker
                value={theme.sidebarAccent}
                onChangeComplete={(c) => patch({ sidebarAccent: toHex(c) })}
              >
                {circleTrigger(theme.sidebarAccent)}
              </ColorPicker>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                تمييز
              </Typography.Text>
            </Space>
            <Space direction="vertical" size={6} align="center">
              <ColorPicker
                format="rgb"
                value={theme.sidebarText}
                onChangeComplete={(c) => patch({ sidebarText: c.toRgbString() })}
              >
                <div
                  role="presentation"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: theme.sidebarText,
                    border: '2px solid #e5e7eb',
                    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)',
                    cursor: 'pointer',
                  }}
                />
              </ColorPicker>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                النص
              </Typography.Text>
            </Space>
          </Space>
        </Space>
      </Card>

      <Card size="small" style={{ borderRadius: 12 }}>
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <Space align="start" size={12}>
            <FileTextOutlined style={{ fontSize: 22, color: accentIconColor, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <Typography.Title level={5} style={{ margin: 0 }}>
                ألوان الموقع الإلكتروني
              </Typography.Title>
              <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
                يمكنك اختيار الألوان الخاصة بالموقع الإلكتروني من خلال رابط تعديل بيانات الجمعية. أي تعديل هنا
                يُحفظ في المتصفح كمتغيرات CSS (--jood-website-*) للاستخدام في الواجهة العامة.
              </Typography.Paragraph>
            </div>
          </Space>

          <Space size={20} wrap align="end">
            <Space direction="vertical" size={6} align="center">
              <ColorPicker
                value={theme.websitePrimary}
                onChangeComplete={(c) => patch({ websitePrimary: toHex(c) })}
              >
                {circleTrigger(theme.websitePrimary)}
              </ColorPicker>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                أساسي
              </Typography.Text>
            </Space>
            <Space direction="vertical" size={6} align="center">
              <ColorPicker
                value={theme.websiteSecondary}
                onChangeComplete={(c) => patch({ websiteSecondary: toHex(c) })}
              >
                {circleTrigger(theme.websiteSecondary)}
              </ColorPicker>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                ثانوي
              </Typography.Text>
            </Space>
            <Space direction="vertical" size={6} align="center">
              <ColorPicker
                value={theme.websiteAccent}
                onChangeComplete={(c) => patch({ websiteAccent: toHex(c) })}
              >
                {circleTrigger(theme.websiteAccent)}
              </ColorPicker>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                مميز
              </Typography.Text>
            </Space>
          </Space>
        </Space>
      </Card>
    </Space>
  );
}
