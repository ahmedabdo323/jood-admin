export interface PopupWindowRow {
  id: string;
  title: string;
  /** i18n key suffix, e.g. "home" -> popups.displayLocation.home */
  locationKey: string;
  active: boolean;
  /** Optional HTML body for edit form prefill */
  content?: string;
}

export function buildPopupWindowsRows(): PopupWindowRow[] {
  return [
    {
      id: "1",
      title: "ابدأ يومك بخير يدوم",
      locationKey: "home",
      active: true,
    },
  ];
}

export function findPopupWindowById(id: string): PopupWindowRow | undefined {
  return buildPopupWindowsRows().find((r) => r.id === id);
}
