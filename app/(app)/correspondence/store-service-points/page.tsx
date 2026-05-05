"use client";

import React from "react";
import {
  CorrespondencePageLayout,
  StoreServicePointsPanel,
} from "@/components/correspondence";

export default function StoreServicePointsPage() {
  return (
    <CorrespondencePageLayout titleKey="correspondence.pages.storeServicePoints">
      <StoreServicePointsPanel />
    </CorrespondencePageLayout>
  );
}
