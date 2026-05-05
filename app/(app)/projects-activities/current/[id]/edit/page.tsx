'use client';

import React, { useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { App, Button, Card, Empty, Form, Input, InputNumber, Space, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';
import { findCurrentProjectById } from '@/lib/current-projects-mock';

type EditFormValues = {
  name: string;
  categories: string;
  requiredAmount: number;
};

export default function ProjectEditPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const params = useParams();
  const id = typeof params.id === 'string' ? params.id : Array.isArray(params.id) ? params.id[0] : '';

  const project = useMemo(() => (id ? findCurrentProjectById(id) : undefined), [id]);
  const [form] = Form.useForm<EditFormValues>();

  useEffect(() => {
    if (!project) return;
    form.setFieldsValue({
      name: project.name,
      categories: project.categories,
      requiredAmount: project.requiredAmount,
    });
  }, [project, form]);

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
            { label: t('projects.current.editBreadcrumb') },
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

  const onFinish = async (_values: EditFormValues) => {
    await Promise.resolve();
    message.success(t('common.save'));
    router.push(`/projects-activities/current/${encodeURIComponent(id)}`);
  };

  return (
    <div>
      <PageBreadcrumb
        title={t('projects.current.editPageTitle')}
        subtitle={project.name}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.projectsActivities') },
          { label: t('sidebar.projectsCurrent'), href: '/projects-activities/current' },
          { label: project.name, href: `/projects-activities/current/${encodeURIComponent(id)}` },
          { label: t('projects.current.editBreadcrumb') },
        ]}
        extra={
          <Space wrap>
            <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/projects-activities/current')}>
              {t('projects.current.backToList')}
            </Button>
          </Space>
        }
      />

      <Card style={{ borderRadius: 12, maxWidth: 560 }}>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 24 }}>
          {t('projects.current.table.code')}: <Typography.Text strong>{project.code}</Typography.Text>
        </Typography.Paragraph>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label={t('projects.current.formName')}
            rules={[{ required: true, message: t('projects.create.fieldRequired') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="categories"
            label={t('projects.current.formCategories')}
            rules={[{ required: true, message: t('projects.create.fieldRequired') }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="requiredAmount"
            label={t('projects.current.formRequiredAmount')}
            rules={[{ required: true, message: t('projects.create.fieldRequired') }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Space wrap>
            <Button type="primary" htmlType="submit">
              {t('projects.current.editSave')}
            </Button>
            <Button
              onClick={() => router.push(`/projects-activities/current/${encodeURIComponent(id)}`)}
            >
              {t('common.cancel')}
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
}
