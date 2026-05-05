'use client';

import React, { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { App, Button, Card, Empty, Space, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { ProductForm, productRowToFormValues, type ProductFormValues } from '@/components/products';
import { useLocale } from '@/providers/locale-provider';
import { findProductById } from '@/lib/products-mock';

async function submitProduct(_body: unknown): Promise<void> {
  await Promise.resolve();
}

export default function ProductEditPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const product = useMemo(() => (id ? findProductById(id) : undefined), [id]);

  const initialValues = useMemo(() => (product ? productRowToFormValues(product) : undefined), [product]);

  const onFinish = async (values: ProductFormValues) => {
    const body = {
      ...values,
      id,
      thumbnail_image: values.thumbnail_image?.map((f) => f.name).filter(Boolean) ?? [],
      additional_images: values.additional_images?.map((f) => f.name).filter(Boolean) ?? [],
    };
    await submitProduct(body);
    message.success(t('common.save'));
    router.push(`/products/current/${encodeURIComponent(id)}`);
  };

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
            { label: t('products.current.editBreadcrumb') },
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

  return (
    <div>
      <PageBreadcrumb
        title={t('products.current.editPageTitle')}
        subtitle={product.name}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.products') },
          { label: t('sidebar.productsCurrent'), href: '/products/current' },
          { label: product.name, href: `/products/current/${encodeURIComponent(id)}` },
          { label: t('products.current.editBreadcrumb') },
        ]}
        extra={
          <Space wrap>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/products/current')}>
              {t('products.current.backToList')}
            </Button>
          </Space>
        }
      />

      <Typography.Paragraph type="secondary" style={{ marginBottom: 16 }}>
        {t('products.current.table.code')}: <Typography.Text strong>{product.code}</Typography.Text>
      </Typography.Paragraph>

      <ProductForm
        key={product.id}
        initialValues={initialValues}
        onFinish={onFinish}
        basicCardTitleKey="products.form.sectionEditProduct"
      />
    </div>
  );
}
