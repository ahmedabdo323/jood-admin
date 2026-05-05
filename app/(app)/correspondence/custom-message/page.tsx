"use client";

import React from "react";
import {
  CorrespondencePageLayout,
  CustomMessageForm,
} from "@/components/correspondence";

export default function CustomMessagePage() {
  return (
    <CorrespondencePageLayout titleKey="correspondence.pages.customMessage">
      <CustomMessageForm />
    </CorrespondencePageLayout>
  );
}
