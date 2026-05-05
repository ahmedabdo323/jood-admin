export interface PopupWindowRow {
  id: string;
  title: string;
  /** i18n key suffix, e.g. "home" -> popups.displayLocation.home */
  locationKey: string;
  active: boolean;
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
