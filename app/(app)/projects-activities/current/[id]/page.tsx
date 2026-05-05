'use client';

import React, { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, Descriptions, Empty, Space, Tag, Typography } from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { ProjectDonationsSection } from '@/components/projects/ProjectDonationsSection';
import { useLocale } from '@/providers/locale-provider';
import { findCurrentProjectById, type ProjectRow, type ProjectStatus } from '@/lib/current-projects-mock';

function statusTag(t: (k: string) => string, status: ProjectStatus) {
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
      {t('projects.current.statusActive')}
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
      {t('projects.current.statusInactive')}
    </Tag>
  );
}

export default function ProjectDetailPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const project = useMemo(() => (id ? findCurrentProjectById(id) : undefined), [id]);

  if (!project) {
    return (
      <div>
        <PageBreadcrumb
          title={t('projects.current.detailNotFound')}
          subtitle={t('dashboard.welcome')}
          items={[
            { label: t('common.dashboard'), href: '/dashboard' },
            { label: t('sidebar.projectsActivities') },
            { label: t('sidebar.projectsCurrent'), href: '/projects-activities/current' },
            { label: id || '—' },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t('projects.current.detailNotFound')}>
            <Button type="primary" onClick={() => router.push('/projects-activities/current')}>
              {t('projects.current.backToList')}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const items = detailItems(t, project);

  return (
    <div>
      <PageBreadcrumb
        title={project.name}
        subtitle={t('projects.current.detailSubtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.projectsActivities') },
          { label: t('sidebar.projectsCurrent'), href: '/projects-activities/current' },
          { label: project.name },
        ]}
        extra={
          <Space wrap>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() =>
                router.push(`/projects-activities/current/${encodeURIComponent(project.id)}/edit`)
              }
            >
              {t('common.edit')}
            </Button>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/projects-activities/current')}>
              {t('projects.current.backToList')}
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
                background: project.thumbColor,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {project.name.charAt(0)}
            </div>
            <div>
              <Typography.Title level={4} style={{ margin: 0 }}>
                {project.name}
              </Typography.Title>
              <Typography.Text type="secondary">
                {t('projects.current.table.code')}: {project.code}
              </Typography.Text>
            </div>
            <div style={{ marginInlineStart: 'auto' }}>{statusTag(t, project.status)}</div>
          </div>
        </Card>

        <Card title={t('projects.current.detailSectionOverview')} style={{ borderRadius: 12 }}>
          <Descriptions column={{ xs: 1, sm: 2 }} bordered size="middle" items={items} />
        </Card>

        <ProjectDonationsSection projectId={project.id} />
      </Space>
    </div>
  );
}

function detailItems(t: (k: string) => string, p: ProjectRow) {
  return [
    { key: '1', label: t('projects.current.table.categories'), children: p.categories },
    { key: '2', label: t('projects.current.table.requiredAmount'), children: p.requiredAmount.toLocaleString('ar-SA') },
    { key: '3', label: t('projects.current.table.totalAmount'), children: p.totalAmount.toLocaleString('ar-SA') },
    { key: '4', label: t('projects.current.table.donationCount'), children: p.donationCount },
    { key: '5', label: t('projects.current.table.verificationPercent'), children: `${p.verificationPercent}%` },
    { key: '6', label: t('projects.current.table.donationType'), children: p.donationType },
    {
      key: '7',
      label: t('projects.current.detailDescription'),
      span: 2,
      children: t('projects.current.detailDescriptionPlaceholder'),
    },
  ];
}
