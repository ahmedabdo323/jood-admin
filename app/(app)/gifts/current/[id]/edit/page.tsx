'use client';

import React, { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { App, Button, Card, Empty, Space } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { GiftProjectForm, giftRowToFormValues, type GiftProjectFormValues } from '@/components/gifts';
import { useLocale } from '@/providers/locale-provider';
import { findGiftById } from '@/lib/gifts-mock';
import dayjs from 'dayjs';

async function submitGiftProject(_body: unknown): Promise<void> {
  await Promise.resolve();
}

export default function GiftEditPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const gift = useMemo(() => (id ? findGiftById(id) : undefined), [id]);

  const initialValues = useMemo(() => (gift ? giftRowToFormValues(gift) : undefined), [gift]);

  const onFinish = async (values: GiftProjectFormValues) => {
    const body = {
      ...values,
      id,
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
    router.push(`/gifts/current/${encodeURIComponent(id)}`);
  };

  if (!gift) {
    return (
      <div>
        <PageBreadcrumb
          title={t('gifts.current.detailNotFound')}
          subtitle={t('dashboard.welcome')}
          items={[
            { label: t('common.dashboard'), href: '/dashboard' },
            { label: t('sidebar.gifts') },
            { label: t('sidebar.giftsCurrent'), href: '/gifts/current' },
            { label: id || '—' },
            { label: t('gifts.current.editBreadcrumb') },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t('gifts.current.detailNotFound')}>
            <Button type="primary" onClick={() => router.push('/gifts/current')}>
              {t('gifts.current.backToList')}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageBreadcrumb
        title={t('gifts.current.editPageTitle')}
        subtitle={gift.name}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.gifts') },
          { label: t('sidebar.giftsCurrent'), href: '/gifts/current' },
          { label: gift.name, href: `/gifts/current/${encodeURIComponent(id)}` },
          { label: t('gifts.current.editBreadcrumb') },
        ]}
        extra={
          <Space wrap>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/gifts/current')}>
              {t('gifts.current.backToList')}
            </Button>
          </Space>
        }
      />
      <GiftProjectForm key={gift.id} initialValues={initialValues} onFinish={onFinish} />
    </div>
  );
}
