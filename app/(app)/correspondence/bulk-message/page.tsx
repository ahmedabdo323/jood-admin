"use client";

import React from "react";
import {
  BulkMessageForm,
  CorrespondencePageLayout,
} from "@/components/correspondence";

export default function BulkMessagePage() {
  return (
    <CorrespondencePageLayout titleKey="correspondence.pages.bulkMessage">
      <BulkMessageForm />
    </CorrespondencePageLayout>
  );
}
