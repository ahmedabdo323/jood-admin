'use client';

import React from 'react';
import { Card, Typography } from 'antd';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';

export default function ProductsShippingRequestsPage() {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t('products.shipping.title')}
        subtitle={t('products.shipping.subtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.products') },
          { label: t('sidebar.productsShippingRequests') },
        ]}
      />
      <Card style={{ borderRadius: 12 }}>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
          {t('products.shipping.subtitle')}
        </Typography.Paragraph>
      </Card>
    </div>
  );
}
