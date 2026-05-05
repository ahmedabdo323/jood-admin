'use client';

import React, { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, Descriptions, Empty, Space, Tag, Typography } from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';
import { findProductById, type ProductStatus } from '@/lib/products-mock';

function statusTag(t: (k: string) => string, status: ProductStatus) {
  return status === 'active' ? (
    <Tag
      style={{
        margin: 0,
        borderRadius: 999,
        borderColor: '#bbf7d0',
        color: '#15803d',
        background: '#f0fdf4',
      }}
    >
      {t('products.current.statusActive')}
    </Tag>
  ) : (
    <Tag
      style={{
        margin: 0,
        borderRadius: 999,
        borderColor: '#fecaca',
        color: '#b91c1c',
        background: '#fef2f2',
      }}
    >
      {t('products.current.statusInactive')}
    </Tag>
  );
}

export default function ProductDetailPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const product = useMemo(() => (id ? findProductById(id) : undefined), [id]);

  if (!product) {
    return (
      <div>
        <PageBreadcrumb
          title={t('products.current.detailNotFound')}
          subtitle={t('dashboard.welcome')}
          items={[
            { label: t('common.dashboard'), href: '/dashboard' },
            { label: t('sidebar.products') },
            { label: t('sidebar.productsCurrent'), href: '/products/current' },
            { label: id || '—' },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t('products.current.detailNotFound')}>
            <Button type="primary" onClick={() => router.push('/products/current')}>
              {t('products.current.backToList')}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const items = [
    { key: '1', label: t('products.current.table.price'), children: product.price.toLocaleString('ar-SA') },
    { key: '2', label: t('products.current.table.stock'), children: product.stockCount.toLocaleString('ar-SA') },
    {
      key: '3',
      label: t('products.current.table.totalPriceLine'),
      children: product.salesTotal.toLocaleString('ar-SA'),
    },
    {
      key: '4',
      label: t('products.current.table.purchaseCountLine'),
      children: product.purchaseCount.toLocaleString('ar-SA'),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={product.name}
        subtitle={t('products.current.detailSubtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.products') },
          { label: t('sidebar.productsCurrent'), href: '/products/current' },
          { label: product.name },
        ]}
        extra={
          <Space wrap>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => router.push(`/products/current/${encodeURIComponent(product.id)}/edit`)}
            >
              {t('common.edit')}
            </Button>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/products/current')}>
              {t('products.current.backToList')}
            </Button>
          </Space>
        }
      />

      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
          <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 12,
                background: product.thumbColor,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {product.name.charAt(0)}
            </div>
            <div>
              <Typography.Title level={4} style={{ margin: 0 }}>
                {product.name}
              </Typography.Title>
              <Typography.Text type="secondary">
                {t('products.current.table.code')}: {product.code}
              </Typography.Text>
            </div>
            <div style={{ marginInlineStart: 'auto' }}>{statusTag(t, product.status)}</div>
          </div>
        </Card>

        <Card title={t('products.current.detailSectionOverview')} style={{ borderRadius: 12 }}>
          <Descriptions column={{ xs: 1, sm: 2 }} bordered size="middle" items={items} />
        </Card>
      </Space>
    </div>
  );
}
