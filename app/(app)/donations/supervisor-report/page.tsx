'use client';

import React, { useMemo, useState } from 'react';
import { Button, Card, Col, DatePicker, Row, Space, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  PrinterOutlined,
  EyeOutlined,
  CalendarOutlined,
  DollarOutlined,
  FundProjectionScreenOutlined,
  HeartOutlined,
  BranchesOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';
import {
  buildSupervisorProjects,
  buildSupervisorSummary,
  type SupervisorProjectRow,
} from '@/lib/donations-mock';
import dayjs from 'dayjs';

const tealBg = '#5dbebd';

function SectionHeader({ icon, title, color = tealBg }: { icon: React.ReactNode; title: string; color?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 18,
        }}
      >
        {icon}
      </div>
      <Typography.Title level={5} style={{ margin: 0 }}>
        {title}
      </Typography.Title>
    </div>
  );
}

const projectTableColumns = (t: (k: string) => string): ColumnsType<SupervisorProjectRow> => [
  {
    title: t('donations.supervisor.table.projectName'),
    dataIndex: 'project_name',
    width: 200,
  },
  {
    title: t('donations.supervisor.table.creditCard'),
    dataIndex: 'credit_card',
    width: 120,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.bankTransfer'),
    dataIndex: 'bank_transfer',
    width: 120,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.branchesBankTransfer'),
    dataIndex: 'branches_bank_transfer',
    width: 140,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.branchesPos'),
    dataIndex: 'branches_pos',
    width: 130,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.branchesBankCheck'),
    dataIndex: 'branches_bank_check',
    width: 140,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.total'),
    dataIndex: 'total',
    width: 120,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.details'),
    key: 'details',
    width: 80,
    render: () => (
      <Button
        type="text"
        size="small"
        icon={<EyeOutlined />}
        style={{
          width: 32, height: 32, minWidth: 32, borderRadius: '50%',
          color: '#7c3aed', border: '1px solid #7c3aed33', background: '#7c3aed14',
        }}
      />
    ),
  },
];

const campaignTableColumns = (t: (k: string) => string): ColumnsType<SupervisorProjectRow> => [
  {
    title: t('donations.supervisor.table.projectName'),
    dataIndex: 'project_name',
    width: 200,
  },
  {
    title: t('donations.supervisor.table.creditCard'),
    dataIndex: 'credit_card',
    width: 120,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.bankTransfer'),
    dataIndex: 'bank_transfer',
    width: 120,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.branchesBankTransfer'),
    dataIndex: 'branches_bank_transfer',
    width: 140,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.branchesPos'),
    dataIndex: 'branches_pos',
    width: 130,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.branchesBankCheck'),
    dataIndex: 'branches_bank_check',
    width: 140,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
  {
    title: t('donations.supervisor.table.total'),
    dataIndex: 'total',
    width: 120,
    render: (v: number) => v.toLocaleString('ar-SA'),
  },
];

const branchTableColumns = (t: (k: string) => string) => [
  { title: t('donations.supervisor.table.branchName'), dataIndex: 'project_name', width: 200 },
  { title: t('donations.supervisor.table.bankTransfer'), dataIndex: 'bank_transfer', width: 140, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.branchesPos'), dataIndex: 'branches_pos', width: 140, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.branchesBankCheck'), dataIndex: 'branches_bank_check', width: 140, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.total'), dataIndex: 'total', width: 120, render: (v: number) => v.toLocaleString('ar-SA') },
];

const quickDonationColumns = (t: (k: string) => string) => [
  { title: t('donations.supervisor.table.classification'), dataIndex: 'project_name', width: 200 },
  { title: t('donations.supervisor.table.creditCard'), dataIndex: 'credit_card', width: 120, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.bankTransfer'), dataIndex: 'bank_transfer', width: 120, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.branchesBankTransfer'), dataIndex: 'branches_bank_transfer', width: 140, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.branchesPos'), dataIndex: 'branches_pos', width: 130, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.branchesBankCheck'), dataIndex: 'branches_bank_check', width: 140, render: (v: number) => v.toLocaleString('ar-SA') },
  { title: t('donations.supervisor.table.total'), dataIndex: 'total', width: 120, render: (v: number) => v.toLocaleString('ar-SA') },
];

export default function SupervisorReportPage() {
  const { t } = useLocale();
  const [fromDate, setFromDate] = useState(dayjs('2026-04-21'));
  const [toDate, setToDate] = useState(dayjs('2026-04-28'));

  const projects = useMemo(() => buildSupervisorProjects(), []);
  const summary = useMemo(() => buildSupervisorSummary(), []);

  const summaryItems = [
    { label: t('donations.supervisor.summary.totalStore'), value: summary.total_store },
    { label: t('donations.supervisor.summary.totalCreditCard'), value: summary.total_credit_card },
    { label: t('donations.supervisor.summary.totalBankTransfer'), value: summary.total_bank_transfer },
    { label: t('donations.supervisor.summary.totalBranchesTransfer'), value: summary.total_branches_transfer },
    { label: t('donations.supervisor.summary.totalBranchesPos'), value: summary.total_branches_pos },
    { label: t('donations.supervisor.summary.totalBranchesCheck'), value: summary.total_branches_check },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t('sidebar.donationsSupervisorReport')}
        subtitle={t('donations.supervisor.subtitle')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.donations') },
          { label: t('sidebar.donationsSupervisorReport') },
        ]}
      />

      <Card style={{ borderRadius: 12, marginBottom: 16 }} styles={{ body: { padding: 16 } }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t('donations.supervisor.title')}
          </Typography.Title>
          <Space wrap size={12}>
            <Space size={8}>
              <DatePicker
                value={fromDate}
                onChange={(d) => d && setFromDate(d)}
                format="YYYY/MM/DD HH:mm"
                showTime
                suffixIcon={<CalendarOutlined />}
                style={{ width: 200 }}
              />
              <DatePicker
                value={toDate}
                onChange={(d) => d && setToDate(d)}
                format="YYYY/MM/DD HH:mm"
                showTime
                suffixIcon={<CalendarOutlined />}
                style={{ width: 200 }}
              />
            </Space>
            <Button type="primary" icon={<SearchOutlined />} size="large">
              {t('common.search')}
            </Button>
            <Button type="primary" icon={<PrinterOutlined />} size="large" style={{ background: '#5dbebd', borderColor: '#5dbebd' }}>
              {t('donations.supervisor.print')}
            </Button>
          </Space>
        </div>

        {/* Summary */}
        <SectionHeader icon={<DollarOutlined />} title={t('donations.supervisor.sectionTotal')} />
        <Row gutter={[16, 12]} style={{ marginBottom: 24 }}>
          {summaryItems.map((item) => (
            <Col xs={24} sm={12} md={8} key={item.label}>
              <Typography.Text type="secondary">{item.label}: </Typography.Text>
              <Typography.Text strong>{item.value.toLocaleString('ar-SA')}</Typography.Text>
            </Col>
          ))}
        </Row>

        {/* Project Donations */}
        <SectionHeader icon={<FundProjectionScreenOutlined />} title={t('donations.supervisor.sectionProjects')} />
        <Table<SupervisorProjectRow>
          rowKey="id"
          size="small"
          columns={projectTableColumns(t)}
          dataSource={projects}
          pagination={false}
          scroll={{ x: 1000 }}
          style={{ marginBottom: 24 }}
          locale={{ emptyText: t('table.noData') }}
        />

        {/* Campaign Donations */}
        <SectionHeader icon={<HeartOutlined />} title={t('donations.supervisor.sectionCampaigns')} color="#e74c3c" />
        <Table
          rowKey="id"
          size="small"
          columns={campaignTableColumns(t)}
          dataSource={[]}
          pagination={false}
          scroll={{ x: 1000 }}
          style={{ marginBottom: 24 }}
          locale={{ emptyText: t('table.noData') }}
        />

        {/* Branch Donations */}
        <SectionHeader icon={<BranchesOutlined />} title={t('donations.supervisor.sectionBranches')} color="#3498db" />
        <Table
          rowKey="id"
          size="small"
          columns={branchTableColumns(t)}
          dataSource={[]}
          pagination={false}
          scroll={{ x: 700 }}
          style={{ marginBottom: 24 }}
          locale={{ emptyText: t('table.noData') }}
        />

        {/* Quick Donations */}
        <SectionHeader icon={<ThunderboltOutlined />} title={t('donations.supervisor.sectionQuickDonation')} color="#f39c12" />
        <Table
          rowKey="id"
          size="small"
          columns={quickDonationColumns(t)}
          dataSource={[]}
          pagination={false}
          scroll={{ x: 1000 }}
          locale={{ emptyText: t('table.noData') }}
        />
      </Card>
    </div>
  );
}
