'use client';

import React, { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, Descriptions, Empty, Space, Tag, Typography } from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';
import { findGiftById, type GiftRow, type GiftStatus } from '@/lib/gifts-mock';

function statusTag(t: (k: string) => string, status: GiftStatus) {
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
      {t('gifts.current.statusActive')}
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
      {t('gifts.current.statusInactive')}
    </Tag>
  );
}

export default function GiftDetailPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const gift = useMemo(() => (id ? findGiftById(id) : undefined), [id]);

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

  const items = detailItems(t, gift);

  return (
    <div>
      <PageBreadcrumb
        title={gift.name}
        subtitle={t('gifts.current.detailSubtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.gifts') },
          { label: t('sidebar.giftsCurrent'), href: '/gifts/current' },
          { label: gift.name },
        ]}
        extra={
          <Space wrap>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => router.push(`/gifts/current/${encodeURIComponent(gift.id)}/edit`)}
            >
              {t('common.edit')}
            </Button>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/gifts/current')}>
              {t('gifts.current.backToList')}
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
                background: gift.thumbColor,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {gift.name.charAt(0)}
            </div>
            <div>
              <Typography.Title level={4} style={{ margin: 0 }}>
                {gift.name}
              </Typography.Title>
              <Typography.Text type="secondary">
                {t('gifts.current.table.code')}: {gift.code}
              </Typography.Text>
            </div>
            <div style={{ marginInlineStart: 'auto' }}>{statusTag(t, gift.status)}</div>
          </div>
        </Card>

        <Card title={t('gifts.current.detailSectionOverview')} style={{ borderRadius: 12 }}>
          <Descriptions column={{ xs: 1, sm: 2 }} bordered size="middle" items={items} />
        </Card>
      </Space>
    </div>
  );
}

function detailItems(t: (k: string) => string, g: GiftRow) {
  return [
    { key: '1', label: t('gifts.current.table.categories'), children: g.categories },
    { key: '2', label: t('gifts.current.table.requiredAmount'), children: g.requiredAmount.toLocaleString('ar-SA') },
    {
      key: '3',
      label: t('gifts.current.table.totalAmountLine'),
      children: g.totalAmount.toLocaleString('ar-SA'),
    },
    { key: '4', label: t('gifts.current.table.donorCountLine'), children: g.donorCount },
    { key: '5', label: t('gifts.current.table.achievementLine'), children: `${g.achievementPercent}%` },
    { key: '6', label: t('gifts.current.table.donationType'), children: g.donationType },
    {
      key: '7',
      label: t('gifts.current.detailDescription'),
      span: 2,
      children: t('gifts.current.detailDescriptionPlaceholder'),
    },
  ];
}
