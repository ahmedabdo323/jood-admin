'use client';

import React from 'react';
import { Avatar, Button, Card, Checkbox, Descriptions, Space, Table, Tabs, Tag, Typography } from 'antd';
import { EditOutlined, MailOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';
import { PageBreadcrumb } from '@/components/layout';
import { InterfaceThemeTab } from '@/components/association/InterfaceThemeTab';
import { useLocale } from '@/providers/locale-provider';

export default function AssociationProfilePage() {
  const { t } = useLocale();

  const basicInfoItems = [
    { key: '1', label: 'اسم الجمعية', children: 'جمعية جود الخيرية' },
    { key: '2', label: 'رقم الترخيص', children: '1234' },
    { key: '3', label: 'رقم السجل', children: '2045000123' },
    { key: '4', label: 'الكيان', children: 'جمعية أهلية' },
    { key: '5', label: 'التصنيف', children: 'خدمات اجتماعية' },
    { key: '6', label: 'تاريخ التأسيس', children: '10/02/2019' },
    { key: '7', label: 'المدينة', children: 'الرياض' },
    { key: '8', label: 'الحي', children: 'اليرموك' },
    { key: '9', label: 'العنوان الوطني', children: 'الرياض 13243 - المملكة العربية السعودية' },
    { key: '10', label: 'البريد الإلكتروني', children: 'info@jood.org.sa' },
    { key: '11', label: 'رقم الجوال', children: '+966512345678' },
    { key: '12', label: 'الهاتف', children: '+966114567890' },
    { key: '13', label: 'الموقع الإلكتروني', children: 'https://jood.org.sa' },
    { key: '14', label: 'اسم المسؤول', children: 'أحمد محمد' },
    { key: '15', label: 'رقم حساب الآيبان', children: 'SA0380000000608010167519' },
    {
      key: '16',
      label: 'نبذة تعريفية',
      children:
        'جمعية غير ربحية تهدف إلى دعم الأسر المحتاجة وتمكين المستفيدين من خلال برامج تنموية مستدامة.',
    },
  ];

  const documentThumb = (label: string) => (
    <div
      style={{
        width: 120,
        height: 72,
        borderRadius: 8,
        border: '1px solid #e5e7eb',
        background: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        color: '#9ca3af',
        textAlign: 'center',
        padding: 8,
      }}
    >
      {label}
    </div>
  );

  const billingInfoItems = [
    {
      key: 'b1',
      label: 'بيانات الفوترة الافتراضية',
      children: 'جود للتبرعات الإلكترونية',
    },
    {
      key: 'b2',
      label: 'اسم الجمعية (مطابق لترخيص الجمعية)',
      children: 'جود للتبرعات الإلكترونية',
    },
    {
      key: 'b3',
      label: 'صورة ترخيص المتجر من المركز الوطني',
      children: documentThumb('معاينة'),
    },
    {
      key: 'b4',
      label: 'العنوان الوطني',
      children:
        'تجربة إدخال العنوان التفصيلي - شارع السلام - منطقة 1 - حي الحمام - 3231 - الرياض - 12267fds',
    },
    {
      key: 'b5',
      label: 'مستند العنوان الوطني',
      children: documentThumb('مستند'),
    },
    {
      key: 'b6',
      label: 'لا يوجد شهادة تسجيل ضريبي',
      children: <Checkbox checked disabled />,
    },
    {
      key: 'b7',
      label: 'الرقم الوطني الموحد 700',
      children: '7070008695',
    },
    {
      key: 'b8',
      label: 'مستند الرقم الوطني الموحد 700',
      children: documentThumb('مستند'),
    },
  ];

  const tealTableHeaderCell = (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      {...props}
      style={{
        ...(props.style as object),
        background: '#13b8bc',
        color: '#fff',
        fontWeight: 600,
      }}
    />
  );

  const tabsItems = [
    {
      key: 'basic',
      label: 'البيانات الأساسية',
      children: (
        <Card
          styles={{
            body: {
              padding: 0,
            },
          }}
          bordered={false}
        >
          <Descriptions
            column={1}
            bordered
            size="middle"
            items={basicInfoItems}
            labelStyle={{ width: 220, fontWeight: 600 }}
            contentStyle={{ background: '#fff' }}
          />
        </Card>
      ),
    },
    {
      key: 'contact',
      label: 'بيانات التواصل',
      children: (
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Card size="small" style={{ borderRadius: 10 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-start' }} align="start">
              <Avatar size={44} icon={<UserOutlined />} style={{ color: '#13b8bc', background: '#ecfeff', border: '1px solid #99f6e4' }} />
              <div style={{ flex: 1 }}>
                <Typography.Text strong>مدير الموقع : متبرع جديد تجريبي</Typography.Text>
                <div style={{ marginTop: 8, color: '#64748b' }}>
                  <Space wrap size={18}>
                    <Typography.Text type="secondary">
                      <PhoneOutlined /> 050189560
                    </Typography.Text>
                    <Typography.Text type="secondary">
                      <MailOutlined /> best@jood.fund
                    </Typography.Text>
                  </Space>
                </div>
              </div>
            </Space>
          </Card>

          <Card size="small" style={{ borderRadius: 10 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-start' }} align="start">
              <Avatar size={44} icon={<UserOutlined />} style={{ color: '#13b8bc', background: '#ecfeff', border: '1px solid #99f6e4' }} />
              <div style={{ flex: 1 }}>
                <Typography.Text strong>مدير المتبرعين : محمد الهاشمي</Typography.Text>
                <div style={{ marginTop: 8, color: '#64748b' }}>
                  <Space wrap size={18}>
                    <Typography.Text type="secondary">
                      <PhoneOutlined /> 050189560
                    </Typography.Text>
                    <Typography.Text type="secondary">
                      <MailOutlined /> donor.manager@jood.org.sa
                    </Typography.Text>
                  </Space>
                </div>
              </div>
            </Space>
          </Card>

          <Card size="small" style={{ borderRadius: 10 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-start' }} align="start">
              <Avatar size={44} icon={<UserOutlined />} style={{ color: '#13b8bc', background: '#ecfeff', border: '1px solid #99f6e4' }} />
              <div style={{ flex: 1 }}>
                <Typography.Text strong>المسؤول الفني : محمد الهاشمي</Typography.Text>
                <div style={{ marginTop: 8, color: '#64748b' }}>
                  <Space wrap size={18}>
                    <Typography.Text type="secondary">
                      <PhoneOutlined /> 050189560
                    </Typography.Text>
                    <Typography.Text type="secondary">
                      <MailOutlined /> technical@jood.org.sa
                    </Typography.Text>
                  </Space>
                </div>
              </div>
            </Space>
          </Card>

          <Card size="small" style={{ borderRadius: 10 }}>
            <Space style={{ width: '100%', justifyContent: 'space-between' }} align="start">
              <Avatar size={44} icon={<UserOutlined />} style={{ color: '#13b8bc', background: '#ecfeff', border: '1px solid #99f6e4' }} />
              <div style={{ flex: 1 }}>
                <Typography.Text strong>حسابات شبكات التواصل : محمد الهاشمي</Typography.Text>
                <div style={{ marginTop: 8, color: '#64748b' }}>
                  <Typography.Text type="secondary">
                    <MailOutlined /> social.accounts@jood.org.sa
                  </Typography.Text>
                </div>
              </div>
            </Space>
          </Card>
        </Space>
      ),
    },
    {
      key: 'bank',
      label: 'الحسابات البنكية',
      children: (
        <Card
          styles={{
            body: {
              padding: 0,
            },
          }}
          bordered={false}
        >
          <div style={{ padding: '0 0 12px 0' }}>
            <Typography.Text style={{ color: '#13b8bc', fontWeight: 600 }}>
              الحسابات البنكية
            </Typography.Text>
          </div>
          <Table
            rowKey="id"
            pagination={false}
            size="middle"
            components={{
              header: {
                cell: tealTableHeaderCell,
              },
            }}
            columns={[
              {
                title: '#',
                dataIndex: 'id',
                width: 80,
              },
              {
                title: 'البنك',
                dataIndex: 'bank',
              },
              {
                title: 'الحساب',
                dataIndex: 'account',
              },
            ]}
            dataSource={[
              { id: 1, bank: 'البنك الأهلي السعودي', account: 'حساب عام' },
              { id: 2, bank: 'البنك الأهلي السعودي', account: 'حساب مشاريع' },
              { id: 3, bank: 'البنك العربي الوطني', account: 'حساب زكاة' },
              { id: 4, bank: 'مصرف الراجحي', account: 'حساب أوقاف' },
            ]}
          />
        </Card>
      ),
    },
    {
      key: 'billing',
      label: 'بيانات الفوترة',
      children: (
        <Space direction="vertical" size={16} style={{ width: '100%' }}>
          <Card
            styles={{
              body: {
                padding: 0,
              },
            }}
            bordered={false}
          >
            <div style={{ padding: '0 0 12px 0' }}>
              <Typography.Text style={{ color: '#13b8bc', fontWeight: 600 }}>
                بيانات الفوترة
              </Typography.Text>
            </div>
            <Descriptions
              column={1}
              bordered
              size="middle"
              items={billingInfoItems}
              labelStyle={{ width: 280, fontWeight: 600 }}
              contentStyle={{ background: '#fff' }}
            />
          </Card>

          <Card
            title={
              <Typography.Text style={{ color: '#13b8bc', fontWeight: 600 }}>
                بيانات فوترة أخرى
              </Typography.Text>
            }
            styles={{ body: { padding: 0 } }}
            style={{ borderRadius: 10 }}
          >
            <Table
              rowKey="id"
              pagination={false}
              size="middle"
              locale={{ emptyText: '—' }}
              components={{
                header: {
                  cell: tealTableHeaderCell,
                },
              }}
              columns={[
                { title: 'الاسم', dataIndex: 'name' },
                { title: 'العنوان الوطني', dataIndex: 'address' },
                { title: 'رقم التسجيل الضريبي', dataIndex: 'taxNumber' },
              ]}
              dataSource={[]}
            />
          </Card>
        </Space>
      ),
    },
    {
      key: 'donationSections',
      label: 'أقسام التبرعات',
      children: (
        <Card
          styles={{
            body: {
              padding: 0,
            },
          }}
          bordered={false}
        >
          <div style={{ padding: '0 0 12px 0' }}>
            <Typography.Text style={{ color: '#13b8bc', fontWeight: 600 }}>
              أقسام التبرعات
            </Typography.Text>
          </div>
          <Table
            rowKey="id"
            pagination={false}
            size="middle"
            components={{
              header: {
                cell: tealTableHeaderCell,
              },
            }}
            columns={[
              { title: '#', dataIndex: 'id', width: 64 },
              { title: 'الاسم', dataIndex: 'name' },
              {
                title: 'رابط خارجي',
                dataIndex: 'externalLink',
                render: (value: string | undefined) =>
                  value ? (
                    <Typography.Link href={value} target="_blank" rel="noopener noreferrer">
                      اضغط هنا
                    </Typography.Link>
                  ) : (
                    '—'
                  ),
              },
              { title: 'الترتيب', dataIndex: 'sortOrder', width: 100 },
              {
                title: 'الحالة',
                dataIndex: 'active',
                width: 120,
                render: (active: boolean) => (
                  <Tag
                    style={{
                      margin: 0,
                      borderRadius: 999,
                      borderColor: active ? '#bbf7d0' : '#e5e7eb',
                      color: active ? '#15803d' : '#64748b',
                      background: active ? '#f0fdf4' : '#f9fafb',
                    }}
                  >
                    {active ? 'مفعل' : 'غير مفعل'}
                  </Tag>
                ),
              },
            ]}
            dataSource={[
              { id: 1, name: 'كفالة', sortOrder: 7, active: true },
              { id: 2, name: 'رعاية طبية', sortOrder: 6, active: true },
              { id: 3, name: 'كفالة الأيتام', sortOrder: 5, active: true },
              { id: 4, name: 'الوقف الخيري', sortOrder: 4, active: true },
              { id: 5, name: 'إسكان', sortOrder: 3, active: true },
              { id: 6, name: 'بناء المساجد', sortOrder: 2, active: true },
              {
                id: 7,
                name: 'تبرع عام',
                externalLink: 'https://example.com/donate',
                sortOrder: 1,
                active: true,
              },
            ]}
          />
        </Card>
      ),
    },
    {
      key: 'interface',
      label: 'الواجهة',
      children: (
        <Card bordered={false} styles={{ body: { paddingTop: 0 } }}>
          <div style={{ padding: '0 0 12px 0' }}>
            <Typography.Text style={{ color: 'var(--jood-dashboard-primary, #13b8bc)', fontWeight: 600 }}>
              الواجهة
            </Typography.Text>
          </div>
          <InterfaceThemeTab />
        </Card>
      ),
    },
  ];

  return (
    <div>
      <PageBreadcrumb
        title={t('sidebar.associationData')}
        subtitle={t('dashboard.welcome')}
        items={[
          { label: t('common.dashboard'), href: '/dashboard' },
          { label: t('sidebar.myAssociation') },
          { label: t('sidebar.associationData') },
        ]}
      />

      <Card style={{ borderRadius: 12 }}>
        <Space style={{ width: '100%', justifyContent: 'flex-end', marginBottom: 16 }}>
          <Button type="primary" icon={<EditOutlined />}>
            تعديل بيانات الجمعية
          </Button>
        </Space>

        <Tabs
          tabPosition="right"
          items={tabsItems}
          defaultActiveKey="basic"
          style={{ minHeight: 480 }}
        />
      </Card>
    </div>
  );
}
