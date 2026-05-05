'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { App } from 'antd';
import { PageBreadcrumb } from '@/components/layout';
import { ProductForm, type ProductFormValues } from '@/components/products';
import { useLocale } from '@/providers/locale-provider';

async function submitProduct(_body: unknown): Promise<void> {
  await Promise.resolve();
}

export default function ProductsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  const onFinish = async (values: ProductFormValues) => {
    const body = {
      ...values,
      thumbnail_image: values.thumbnail_image?.map((f) => f.name).filter(Boolean) ?? [],
      additional_images: values.additional_images?.map((f) => f.name).filter(Boolean) ?? [],
    };
    await submitProduct(body);
    message.success(t('common.save'));
    router.push('/products/current');
  };

  return (
    <div>
      <PageBreadcrumb
        title={t('products.current.addPageTitle')}
        subtitle={t('products.current.addPageSubtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.products') },
          { label: t('sidebar.productsCurrent'), href: '/products/current' },
          { label: t('sidebar.productsAdd') },
        ]}
      />
      <ProductForm onFinish={onFinish} />
    </div>
  );
}
