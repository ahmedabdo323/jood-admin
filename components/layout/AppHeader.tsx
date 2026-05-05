'use client';

import React from 'react';
import { Layout, Button, Space, Dropdown, Avatar, Typography } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  GlobalOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useLocale } from '@/providers/locale-provider';

const { Header } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AppHeader({ collapsed, onToggle }: AppHeaderProps) {
  const { locale, setLocale, t } = useLocale();

  return (
    <Header
      style={{
        background: '#fff',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #f0f0f0',
        position: 'sticky',
        top: 0,
        zIndex: 99,
        height: 64,
      }}
    >
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={onToggle}
        style={{ fontSize: 16 }}
      />

      <Space size={16}>
        <Dropdown
          menu={{
            items: [
              {
                key: 'en',
                label: t('common.english'),
                onClick: () => setLocale('en'),
              },
              {
                key: 'ar',
                label: t('common.arabic'),
                onClick: () => setLocale('ar'),
              },
            ],
            selectedKeys: [locale],
          }}
          trigger={['click']}
        >
          <Button type="text" icon={<GlobalOutlined />}>
            {locale === 'ar' ? 'العربية' : 'EN'}
          </Button>
        </Dropdown>

        <Dropdown
          menu={{
            items: [
              { key: 'profile', icon: <UserOutlined />, label: t('common.profile') },
              { type: 'divider' },
              { key: 'logout', icon: <LogoutOutlined />, label: t('common.logout'), danger: true },
            ],
          }}
          trigger={['click']}
        >
          <Space style={{ cursor: 'pointer' }}>
            <Avatar size={32} style={{ background: 'var(--jood-dashboard-primary, #13b8bc)' }}>A</Avatar>
            <Text strong>Admin</Text>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
}
