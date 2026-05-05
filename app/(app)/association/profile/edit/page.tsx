'use client';

import React from 'react';
import { Card, Typography } from 'antd';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';

export default function EditAssociationProfilePage() {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t('sidebar.editAssociationData')}
        subtitle={t('dashboard.welcome')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.myAssociation') },
          { label: t('sidebar.editAssociationData') },
        ]}
      />

      <Card style={{ borderRadius: 12 }}>
        <Typography.Text>{t('sidebar.editAssociationData')}</Typography.Text>
      </Card>
    </div>
  );
}
