'use client';

import React from 'react';
import { Card, Typography } from 'antd';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';

export default function ProjectsReportsPage() {
  const { t } = useLocale();

  return (
    <div>
      <PageBreadcrumb
        title={t('sidebar.projectsReports')}
        subtitle={t('dashboard.welcome')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.projectsActivities') },
          { label: t('sidebar.projectsReports') },
        ]}
      />

      <Card style={{ borderRadius: 12 }}>
        <Typography.Text>{t('sidebar.projectsReports')}</Typography.Text>
      </Card>
    </div>
  );
}
