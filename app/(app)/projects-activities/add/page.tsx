"use client";

import { App } from "antd";
import { PageBreadcrumb } from "@/components/layout";
import {
  CREATE_PROJECT_DEFAULT_INITIAL_VALUES,
  ProjectActivityForm,
  type CreateProjectSubmitBody,
} from "@/components/projects/project-activity-form";
import { useLocale } from "@/providers/locale-provider";

async function submitCreateProject(
  _body: CreateProjectSubmitBody,
): Promise<void> {
  await Promise.resolve();
}

export default function ProjectsAddPage() {
  const { t } = useLocale();
  const { message } = App.useApp();

  return (
    <div>
      <PageBreadcrumb
        title={t("sidebar.projectsAdd")}
        subtitle={t("dashboard.welcome")}
        items={[
          { label: t("sidebar.projectsActivities") },
          { label: t("sidebar.projectsAdd") },
        ]}
      />

      <ProjectActivityForm
        formKey="create"
        initialValues={CREATE_PROJECT_DEFAULT_INITIAL_VALUES}
        submitLabel={t("projects.create.saveProject")}
        onSubmit={async (body) => {
          await submitCreateProject(body);
          message.success(t("common.save"));
        }}
      />
    </div>
  );
}
