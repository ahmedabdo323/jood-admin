'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { App } from 'antd';
import { PageBreadcrumb } from '@/components/layout';
import { GiftProjectForm, type GiftProjectFormValues } from '@/components/gifts';
import { useLocale } from '@/providers/locale-provider';
import dayjs from 'dayjs';

async function submitGiftProject(_body: unknown): Promise<void> {
  await Promise.resolve();
}

export default function GiftsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();

  const onFinish = async (values: GiftProjectFormValues) => {
    const body = {
      ...values,
      start_date: values.start_date ? dayjs(values.start_date).format('YYYY-MM-DD') : null,
      end_date: values.end_date ? dayjs(values.end_date).format('YYYY-MM-DD') : null,
      main_image: values.main_image?.map((f) => f.name).filter(Boolean) ?? [],
      gift_categories: values.gift_categories.map((row, i) => ({
        ...row,
        horizontal_image: row.horizontal_image?.map((f) => f.name).filter(Boolean) ?? [],
        gift_image: row.gift_image?.map((f) => f.name).filter(Boolean) ?? [],
        is_default: values.default_category_index === i,
      })),
    };
    await submitGiftProject(body);
    message.success(t('common.save'));
    router.push('/gifts/current');
  };

  return (
    <div>
      <PageBreadcrumb
        title={t('gifts.current.addPageTitle')}
        subtitle={t('gifts.current.addPageSubtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.gifts') },
          { label: t('sidebar.giftsCurrent'), href: '/gifts/current' },
          { label: t('sidebar.giftsAdd') },
        ]}
      />
      <GiftProjectForm onFinish={onFinish} />
    </div>
  );
}
