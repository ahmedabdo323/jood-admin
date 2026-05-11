"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { App, Button, Card, Empty, Space, Typography } from "antd";
import { ArrowLeftOutlined, EyeOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import {
  ProjectActivityForm,
  projectRowToCreateProjectFormValues,
  type CreateProjectSubmitBody,
} from "@/components/projects/project-activity-form";
import { useLocale } from "@/providers/locale-provider";
import { findCurrentProjectById } from "@/lib/current-projects-mock";

async function submitUpdateProject(
  _body: CreateProjectSubmitBody,
  _id: string,
): Promise<void> {
  await Promise.resolve();
}

export default function ProjectEditPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const router = useRouter();
  const params = useParams();
  const id =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
        ? params.id[0]
        : "";

  const project = useMemo(
    () => (id ? findCurrentProjectById(id) : undefined),
    [id],
  );

  const initialValues = useMemo(
    () => (project ? projectRowToCreateProjectFormValues(project) : null),
    [project],
  );

  if (!project || !initialValues) {
    return (
      <div>
        <PageBreadcrumb
          title={t("projects.current.detailNotFound")}
          subtitle={t("dashboard.welcome")}
          items={[
            { label: t("sidebar.projectsActivities") },
            {
              label: t("sidebar.projectsCurrent"),
              href: "/projects-activities/current",
            },
            { label: id || "—" },
            { label: t("projects.current.editBreadcrumb") },
          ]}
        />
        <Card style={{ borderRadius: 12 }}>
          <Empty description={t("projects.current.detailNotFound")}>
            <Button
              type="primary"
              onClick={() => router.push("/projects-activities/current")}
            >
              {t("projects.current.backToList")}
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageBreadcrumb
        title={t("projects.current.editPageTitle")}
        subtitle={project.name}
        items={[
          { label: t("sidebar.projectsActivities") },
          {
            label: t("sidebar.projectsCurrent"),
            href: "/projects-activities/current",
          },
          {
            label: project.name,
            href: `/projects-activities/current/${encodeURIComponent(id)}`,
          },
          { label: t("projects.current.editBreadcrumb") },
        ]}
        extra={
          <Space wrap>
            <Button
              icon={<EyeOutlined />}
              onClick={() =>
                router.push(
                  `/projects-activities/current/${encodeURIComponent(id)}`,
                )
              }
            >
              {t("projects.current.view")}
            </Button>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => router.push("/projects-activities/current")}
            >
              {t("projects.current.backToList")}
            </Button>
          </Space>
        }
      />

      <Typography.Paragraph type="secondary" style={{ marginBottom: 16 }}>
        {t("projects.current.table.code")}:{" "}
        <Typography.Text strong>{project.code}</Typography.Text>
      </Typography.Paragraph>

      <ProjectActivityForm
        formKey={project.id}
        initialValues={initialValues}
        submitLabel={t("projects.current.editSave")}
        onSubmit={async (body) => {
          await submitUpdateProject(body, id);
          message.success(t("common.save"));
          router.push(`/projects-activities/current/${encodeURIComponent(id)}`);
        }}
      />
    </div>
  );
}
