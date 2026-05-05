'use client';

import React, { useMemo, useState } from 'react';
import { Button, Card, Col, DatePicker, Row, Space, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  PrinterOutlined,
  DollarOutlined,
  SwapOutlined,
  TeamOutlined,
  BarChartOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';
import {
  buildStatsSummary,
  buildTopDays,
  buildTopHours,
  buildTopProjects,
  buildTopDonorsByAmount,
  buildTopDonorsByRequests,
  type TopDayRow,
  type TopHourRow,
  type TopProjectRow,
  type TopDonorByAmountRow,
  type TopDonorByRequestsRow,
} from '@/lib/statistics-mock';
import dayjs from 'dayjs';

const tealColor = '#5dbebd';
const primaryBlue = '#1e6fdb';

function StatCard({ value, label, subLabel, icon }: { value: string; label: string; subLabel?: string; icon?: React.ReactNode }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px 8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 8 }}>
        <Typography.Title level={3} style={{ margin: 0, color: tealColor, fontSize: 28, fontWeight: 600 }}>{value}</Typography.Title>
        {icon && <span style={{ color: tealColor, fontSize: 20 }}>{icon}</span>}
      </div>
      <Typography.Text style={{ color: '#666', fontSize: 14 }}>{label}</Typography.Text>
      {subLabel && (
        <div style={{ marginTop: 4 }}>
          <Typography.Text style={{ color: '#999', fontSize: 12 }}>{subLabel}</Typography.Text>
        </div>
      )}
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <Typography.Title level={5} style={{ textAlign: 'center', margin: '32px 0 20px', color: '#333', fontWeight: 500 }}>
      {title}
    </Typography.Title>
  );
}

export default function StatisticsPage() {
  const { t } = useLocale();
  const [fromDate, setFromDate] = useState(dayjs('2026-04-25'));
  const [toDate, setToDate] = useState(dayjs('2026-05-02'));

  const summary = useMemo(() => buildStatsSummary(), []);
  const topDays = useMemo(() => buildTopDays(), []);
  const topHours = useMemo(() => buildTopHours(), []);
  const topProjects = useMemo(() => buildTopProjects(), []);
  const topDonorsByAmount = useMemo(() => buildTopDonorsByAmount(), []);
  const topDonorsByRequests = useMemo(() => buildTopDonorsByRequests(), []);

  const topDaysCols: ColumnsType<TopDayRow> = [
    {
      title: t('statistics.topDays.day'),
      dataIndex: 'day',
      align: 'center',
      render: (v: string) => <Typography.Text style={{ color: '#666' }}>{v}</Typography.Text>,
    },
    {
      title: t('statistics.topDays.requests'),
      dataIndex: 'requests',
      width: 120,
      align: 'center',
      render: (v: number) => <Typography.Link style={{ color: tealColor }}>{v} {t('statistics.requests')}</Typography.Link>,
    },
  ];

  const topHoursCols: ColumnsType<TopHourRow> = [
    {
      title: t('statistics.topHours.hour'),
      dataIndex: 'hour',
      align: 'center',
      render: (v: string) => <Typography.Text style={{ color: '#666' }}>{v}</Typography.Text>,
    },
    {
      title: t('statistics.topHours.requests'),
      dataIndex: 'requests',
      width: 120,
      align: 'center',
      render: (v: number) => <Typography.Link style={{ color: tealColor }}>{v} {t('statistics.requests')}</Typography.Link>,
    },
  ];

  const topProjectsCols: ColumnsType<TopProjectRow> = [
    {
      title: t('statistics.topProjects.project'),
      dataIndex: 'project',
      align: 'center',
      render: (v: string) => <Typography.Link style={{ color: tealColor }}>{v}</Typography.Link>,
    },
    {
      title: t('statistics.topProjects.totalAmount'),
      dataIndex: 'totalAmount',
      width: 200,
      align: 'center',
      render: (v: number) => <Typography.Text style={{ color: tealColor }}>{v.toLocaleString('ar-SA')}</Typography.Text>,
    },
  ];

  const topDonorsByAmountCols: ColumnsType<TopDonorByAmountRow> = [
    {
      title: t('statistics.topDonorsAmount.phone'),
      dataIndex: 'phone',
      align: 'center',
      render: (v: string) => <Typography.Link style={{ color: tealColor }}>{v}</Typography.Link>,
    },
    {
      title: t('statistics.topDonorsAmount.totalAmount'),
      dataIndex: 'totalAmount',
      width: 200,
      align: 'center',
      render: (v: number) => <Typography.Text style={{ color: tealColor }}>{v.toLocaleString('ar-SA')}</Typography.Text>,
    },
  ];

  const topDonorsByRequestsCols: ColumnsType<TopDonorByRequestsRow> = [
    {
      title: t('statistics.topDonorsRequests.phone'),
      dataIndex: 'phone',
      align: 'center',
      render: (v: string) => <Typography.Link style={{ color: tealColor }}>{v}</Typography.Link>,
    },
    {
      title: t('statistics.topDonorsRequests.requests'),
      dataIndex: 'requests',
      width: 200,
      align: 'center',
      render: (v: number) => <Typography.Text style={{ color: tealColor }}>{v}</Typography.Text>,
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t('sidebar.statistics')}
        subtitle={t('statistics.subtitle')}
        items={[
          { label: t('common.home'), href: '/dashboard' },
          { label: t('sidebar.statistics') },
        ]}
      />

      <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 24 } }}>
        {/* Header with Title and Controls */}
        <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
          <Col>
            <Typography.Title level={4} style={{ margin: 0, color: '#333' }}>
              {t('statistics.title')}
            </Typography.Title>
          </Col>
          <Col>
            <Space size={8} style={{ marginInline: 10 }}>
              <DatePicker
                value={toDate}
                onChange={(d) => d && setToDate(d)}
                format="HH:mm YYYY/MM/DD"
                showTime={{ format: 'HH:mm' }}
                suffixIcon={<CalendarOutlined style={{ color: tealColor }} />}
                style={{
                  width: 180,
                  background: '#f5f5f5',
                  border: 'none',
                  borderRadius: 8,
                }}
              />
              <DatePicker
                value={fromDate}
                onChange={(d) => d && setFromDate(d)}
                format="HH:mm YYYY/MM/DD"
                showTime={{ format: 'HH:mm' }}
                suffixIcon={<CalendarOutlined style={{ color: tealColor }} />}
                style={{
                  width: 180,
                  background: '#f5f5f5',
                  border: 'none',
                  borderRadius: 8,
                }}
              />
            </Space>
            <Space size={12} wrap>
              <Button
                type="primary"
                icon={<PrinterOutlined />}
                size="large"
                style={{
                  background: primaryBlue,
                  borderColor: primaryBlue,
                  borderRadius: 8,
                  padding: '0 24px',
                }}
              >
                {t('statistics.print')}
              </Button>
              <Button
                type="primary"
                icon={<SearchOutlined />}
                size="large"
                style={{
                  background: primaryBlue,
                  borderColor: primaryBlue,
                  borderRadius: 8,
                  padding: '0 24px',
                }}
              >
                {t('common.search')}
              </Button>

            </Space>
          </Col>
        </Row>

        {/* Average Donation Operation Section */}
        <SectionTitle title={t('statistics.sectionAverage')} />

        {/* Stats Grid - 4 columns */}
        <Card
          size="small"
          style={{
            marginBottom: 32,
            border: '1px solid #f0f0f0',
            borderRadius: 12,
          }}
          styles={{ body: { padding: 0 } }}
        >
          <Row>
            <Col xs={24} sm={12} md={6} style={{ borderInlineEnd: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0' }}>
              <StatCard
                value={`${summary.totalDonations.toLocaleString('ar-SA')} د.ج`}
                label={t('statistics.totalDonations')}
              />
            </Col>
            <Col xs={24} sm={12} md={6} style={{ borderInlineEnd: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0' }}>
              <StatCard
                value={`${summary.donationOperations}`}
                label={t('statistics.donationOperations')}
                subLabel={t('statistics.operation')}
              />
            </Col>
            <Col xs={24} sm={12} md={6} style={{ borderInlineEnd: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0' }}>
              <StatCard
                value={`${summary.donorsCount}`}
                label={t('statistics.donorsCount')}
                subLabel={t('statistics.donor')}
              />
            </Col>
            <Col xs={24} sm={12} md={6} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <StatCard
                value={`${summary.averageDonation.toLocaleString('ar-SA')}`}
                label=""
                subLabel="د.ج"
              />
            </Col>
          </Row>
        </Card>

        {/* Top Days & Hours */}
        <Row gutter={[32, 32]}>
          <Col xs={24} md={12}>
            <SectionTitle title={t('statistics.sectionTopDays')} />
            <Table<TopDayRow>
              rowKey="id"
              size="small"
              pagination={false}
              columns={topDaysCols}
              dataSource={topDays}
              locale={{ emptyText: t('table.noData') }}
              style={{ borderRadius: 8, overflow: 'hidden' }}
            />
          </Col>
          <Col xs={24} md={12}>
            <SectionTitle title={t('statistics.sectionTopHours')} />
            <Table<TopHourRow>
              rowKey="id"
              size="small"
              pagination={false}
              columns={topHoursCols}
              dataSource={topHours}
              locale={{ emptyText: t('table.noData') }}
              style={{ borderRadius: 8, overflow: 'hidden' }}
            />
          </Col>
        </Row>

        {/* Top Projects & Top Donors by Amount */}
        <Row gutter={[32, 32]} style={{ marginTop: 16 }}>
          <Col xs={24} md={12}>
            <SectionTitle title={t('statistics.sectionTopProjects')} />
            <Table<TopProjectRow>
              rowKey="id"
              size="small"
              pagination={false}
              columns={topProjectsCols}
              dataSource={topProjects}
              locale={{ emptyText: t('table.noData') }}
              style={{ borderRadius: 8, overflow: 'hidden' }}
            />
          </Col>
          <Col xs={24} md={12}>
            <SectionTitle title={t('statistics.sectionTopDonorsAmount')} />
            <Table<TopDonorByAmountRow>
              rowKey="id"
              size="small"
              pagination={false}
              columns={topDonorsByAmountCols}
              dataSource={topDonorsByAmount}
              locale={{ emptyText: t('table.noData') }}
              style={{ borderRadius: 8, overflow: 'hidden' }}
            />
          </Col>
        </Row>

        {/* Top Donors by Requests */}
        <SectionTitle title={t('statistics.sectionTopDonorsRequests')} />
        <Row>
          <Col xs={24} md={12}>
            <Table<TopDonorByRequestsRow>
              rowKey="id"
              size="small"
              pagination={false}
              columns={topDonorsByRequestsCols}
              dataSource={topDonorsByRequests}
              locale={{ emptyText: t('table.noData') }}
              style={{ borderRadius: 8, overflow: 'hidden' }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
}
