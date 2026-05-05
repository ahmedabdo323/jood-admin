'use client';

import React, { useState, useMemo } from 'react';
import { Tag, Button, Space } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { PageBreadcrumb } from '@/components/layout';
import { DataTable } from '@/components/table';
import { useLocale } from '@/providers/locale-provider';

interface ExampleRecord {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
}

const MOCK_DATA: ExampleRecord[] = Array.from({ length: 47 }, (_, i) => ({
  id: `${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: (['active', 'inactive', 'pending'] as const)[i % 3],
  createdAt: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
}));

export default function ExamplesPage() {
  const { t } = useLocale();
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const pageSize = 10;

  const filtered = useMemo(() => {
    if (!search) return MOCK_DATA;
    const q = search.toLowerCase();
    return MOCK_DATA.filter(
      (r) => r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q),
    );
  }, [search]);

  const pageData = useMemo(
    () => filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filtered, currentPage],
  );

  const statusCfg: Record<string, { color: string; label: string }> = {
    active: { color: 'green', label: t('common.active') },
    inactive: { color: 'red', label: t('common.inactive') },
    pending: { color: 'orange', label: t('common.pending') },
  };

  const columns: ColumnsType<ExampleRecord> = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    {
      title: t('common.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const cfg = statusCfg[status] || { color: 'default', label: status };
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    { title: 'Created', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: t('common.actions'),
      key: 'actions',
      width: 120,
      render: () => (
        <Space size={4}>
          <Button type="text" size="small" icon={<EyeOutlined />} />
          <Button type="text" size="small" icon={<EditOutlined />} />
          <Button type="text" size="small" danger icon={<DeleteOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title="Examples"
        subtitle="Demonstrates reusable DataTable, Breadcrumb, and Pagination"
        items={[{ label: 'Examples' }]}
        extra={
          <Button type="primary" icon={<PlusOutlined />}>
            {t('common.create')}
          </Button>
        }
      />

      <DataTable<ExampleRecord>
        columns={columns}
        dataSource={pageData}
        rowKey="id"
        searchPlaceholder="Search by name or email..."
        searchValue={search}
        onSearch={(v) => { setSearch(v); setCurrentPage(1); }}
        onRefresh={() => setSearch('')}
        pagination={{
          current: currentPage,
          pageSize,
          total: filtered.length,
          onChange: (page) => setCurrentPage(page),
        }}
        onRow={(record) => ({
          style: { cursor: 'pointer' },
          onClick: () => console.log('Row clicked:', record.id),
        })}
      />
    </div>
  );
}
