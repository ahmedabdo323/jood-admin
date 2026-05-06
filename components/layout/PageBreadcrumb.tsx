'use client';

import React from 'react';
import Link from 'next/link';
import { Breadcrumb, Typography } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import { useLocale } from '@/providers/locale-provider';

const { Title, Text } = Typography;

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface PageBreadcrumbProps {
  title: string;
  subtitle?: string;
  items?: BreadcrumbItem[];
  extra?: React.ReactNode;
}

export function PageBreadcrumb({ title, subtitle, items = [], extra }: PageBreadcrumbProps) {
  const { t } = useLocale();

  const crumbs = [
    { label: t('common.home'), href: '/', icon: <HomeOutlined /> },
    ...items,
  ];

  return (
    <div style={{ marginBottom: 24 }}>
      <Breadcrumb
        style={{ marginBottom: 8 }}
        items={crumbs.map((item) => ({
          title: item.href ? (
            <Link href={item.href} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {item.icon}
              <span>{item.label}</span>
            </span>
          ),
        }))}
      />
      {/* dissable this for now */}
      {/* <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>{title}</Title>
          {subtitle && (
            <Text type="secondary" style={{ marginTop: 4, display: 'block' }}>{subtitle}</Text>
          )}
        </div>
        {extra && <div>{extra}</div>}
      </div> */}
    </div>
  );
}
