"use client";

import React from "react";
import {
  CorrespondenceHistoryPanel,
  CorrespondencePageLayout,
} from "@/components/correspondence";

export default function CorrespondenceHistoryPage() {
  return (
    <CorrespondencePageLayout titleKey="correspondence.pages.history">
      <CorrespondenceHistoryPanel />
    </CorrespondencePageLayout>
  );
}
