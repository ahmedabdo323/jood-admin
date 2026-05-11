"use client";

import React from "react";
import { Button, Space } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CloseCircleOutlined,
  EditOutlined,
  LockOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { CircleIconActionButton } from "@/components/table";
import { RequestsListPage } from "@/components/requests";
import {
  USERS_PERMISSIONS_MOCK_ROWS,
  type UsersPermissionsRow,
} from "@/lib/users-permissions-mock";
import { useLocale } from "@/providers/locale-provider";

export default function UsersPermissionsPage() {
  const { t } = useLocale();

  const columns: ColumnsType<UsersPermissionsRow> = [
    {
      title: t("usersPermissions.table.name"),
      dataIndex: "name",
      width: 220,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: t("usersPermissions.table.email"),
      dataIndex: "email",
      width: 260,
      sorter: (a, b) => a.email.localeCompare(b.email),
    },
    {
      title: t("usersPermissions.table.loggedIn"),
      dataIndex: "loggedIn",
      width: 130,
      sorter: (a, b) => Number(a.loggedIn) - Number(b.loggedIn),
      render: (loggedIn: boolean) =>
        loggedIn ? (
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ef4444",
              display: "inline-block",
            }}
          />
        ) : (
          "-"
        ),
    },
    {
      title: t("usersPermissions.table.options"),
      key: "actions",
      width: 160,
      render: () => (
        <Space size={8}>
          <CircleIconActionButton
            icon={<CloseCircleOutlined />}
            color="#e76f6f"
            title={t("usersPermissions.actions.delete")}
          />
          <CircleIconActionButton
            icon={<LockOutlined />}
            color="#b06cc7"
            title={t("usersPermissions.actions.password")}
          />
          <CircleIconActionButton
            icon={<EditOutlined />}
            color="#13b8bc"
            title={t("common.edit")}
          />
        </Space>
      ),
    },
  ];

  return (
    <RequestsListPage<UsersPermissionsRow>
      title={t("usersPermissions.pageTitle")}
      breadcrumbLabel={t("sidebar.usersPermissions")}
      columns={columns}
      rows={USERS_PERMISSIONS_MOCK_ROWS}
      rowKey="id"
      showCsv
      scrollX={1000}
      tableId="users-permissions"
      lockedColumnKeys={["actions"]}
      listKeyPrefix="usersPermissions.list"
      exportLabelKey="usersPermissions.list.excel"
      menuButtonStyle={{ background: "#13b8bc" }}
      headerActions={
        <Space wrap size={8}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{ background: "#13b8bc" }}
          >
            {t("usersPermissions.header.addUser")}
          </Button>
          <Button danger icon={<CloseCircleOutlined />}>
            {t("usersPermissions.header.logoutAll")}
          </Button>
        </Space>
      }
    />
  );
}
