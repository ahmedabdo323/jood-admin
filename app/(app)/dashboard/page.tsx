'use client';

import React from 'react';
import { Card, Row, Col, Statistic, Typography, Progress, Space } from 'antd';
import {
  ClockCircleOutlined,
  HeartOutlined,
  RiseOutlined,
  TeamOutlined,
  UsergroupAddOutlined,
  FundProjectionScreenOutlined,
} from '@ant-design/icons';
import { CurrencySAR } from '@/components/icons/CurrencySAR';
import { PageBreadcrumb } from '@/components/layout';
import { useLocale } from '@/providers/locale-provider';

export default function DashboardPage() {
  const { t, locale } = useLocale();

  const donationStats = [
    { title: t('dashboard.stats.totalDonations'), value: 2450000, prefix: <CurrencySAR />, icon: <HeartOutlined />, color: '#2563eb' },
    { title: t('dashboard.stats.monthlyDonations'), value: 386200, prefix: <CurrencySAR />, icon: <RiseOutlined />, color: '#0f766e' },
    { title: t('dashboard.stats.activeDonors'), value: 4876, icon: <TeamOutlined />, color: '#7c3aed' },
    { title: t('dashboard.stats.avgDonation'), value: 420, prefix: <CurrencySAR />, icon: <HeartOutlined />, color: '#ea580c' },
  ];

  const associationStats = [
    { title: t('dashboard.stats.activeCampaigns'), value: 12, icon: <FundProjectionScreenOutlined />, color: '#1d4ed8' },
    { title: t('dashboard.stats.beneficiariesServed'), value: 3480, icon: <TeamOutlined />, color: '#16a34a' },
    { title: t('dashboard.stats.activeVolunteers'), value: 216, icon: <UsergroupAddOutlined />, color: '#9333ea' },
    { title: t('dashboard.stats.pendingRequests'), value: 19, icon: <ClockCircleOutlined />, color: '#d97706' },
  ];

  const monthlyDonations = [
    { label: locale === 'ar' ? 'يناير' : 'Jan', value: 240000 },
    { label: locale === 'ar' ? 'فبراير' : 'Feb', value: 265000 },
    { label: locale === 'ar' ? 'مارس' : 'Mar', value: 291000 },
    { label: locale === 'ar' ? 'أبريل' : 'Apr', value: 320000 },
    { label: locale === 'ar' ? 'مايو' : 'May', value: 345000 },
    { label: locale === 'ar' ? 'يونيو' : 'Jun', value: 386200 },
  ];

  const donationPrograms = [
    { key: 'health', label: t('dashboard.charts.healthProgram'), value: 42, color: '#2563eb' },
    { key: 'education', label: t('dashboard.charts.educationProgram'), value: 28, color: '#7c3aed' },
    { key: 'food', label: t('dashboard.charts.foodProgram'), value: 20, color: '#ea580c' },
    { key: 'housing', label: t('dashboard.charts.housingProgram'), value: 10, color: '#16a34a' },
  ];

  const maxDonation = Math.max(...monthlyDonations.map((item) => item.value));
  const chartPoints = monthlyDonations
    .map((item, index) => {
      const x = 40 + index * 95;
      const y = 220 - (item.value / maxDonation) * 170;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div>
      <PageBreadcrumb
        title={t('dashboard.title')}
        subtitle={t('dashboard.welcome')}
        items={[{ label: t('common.dashboard') }]}
      />

      <Typography.Title level={4} style={{ marginTop: 12 }}>
        {t('dashboard.section.donations')}
      </Typography.Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        {donationStats.map((stat) => (
          <Col xs={24} sm={12} lg={6} key={stat.title}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.prefix || stat.icon}
                valueStyle={{ color: stat.color, fontWeight: 700 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Typography.Title level={4} style={{ marginTop: 8 }}>
        {t('dashboard.section.associations')}
      </Typography.Title>

      <Row gutter={[16, 16]}>
        {associationStats.map((stat) => (
          <Col xs={24} sm={12} lg={6} key={stat.title}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color, fontWeight: 700 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Typography.Title level={4} style={{ marginTop: 24 }}>
        {t('dashboard.section.charts')}
      </Typography.Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card title={t('dashboard.charts.donationsTrend')} style={{ borderRadius: 12 }}>
            <svg viewBox="0 0 560 260" width="100%" height="260" role="img" aria-label={t('dashboard.charts.donationsTrend')}>
              <line x1="40" y1="220" x2="530" y2="220" stroke="#e5e7eb" />
              <line x1="40" y1="20" x2="40" y2="220" stroke="#e5e7eb" />
              <polyline fill="none" stroke="#2563eb" strokeWidth="4" points={chartPoints} />
              {monthlyDonations.map((item, index) => {
                const x = 40 + index * 95;
                const y = 220 - (item.value / maxDonation) * 170;

                return (
                  <g key={item.label}>
                    <circle cx={x} cy={y} r="5" fill="#2563eb" />
                    <text x={x} y="244" textAnchor="middle" fill="#6b7280" fontSize="11">
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Card>
        </Col>

        <Col xs={24} lg={10}>
          <Card title={t('dashboard.charts.programDistribution')} style={{ borderRadius: 12 }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {donationPrograms.map((program) => (
                <div key={program.key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <Typography.Text>{program.label}</Typography.Text>
                    <Typography.Text strong>{program.value}%</Typography.Text>
                  </div>
                  <Progress percent={program.value} showInfo={false} strokeColor={program.color} />
                </div>
              ))}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
