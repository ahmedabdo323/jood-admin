export const ASSOCIATION_THEME_STORAGE_KEY = "jood-admin-association-theme";

export const THEME_UPDATE_EVENT = "jood-admin-theme-update";

export type AssociationTheme = {
  dashboardPrimary: string;
  websitePrimary: string;
  websiteSecondary: string;
  websiteAccent: string;
  sidebarBackground: string;
  sidebarAccent: string;
  sidebarText: string;
};

export const DEFAULT_ASSOCIATION_THEME: AssociationTheme = {
  dashboardPrimary: "#13b8bc",
  websitePrimary: "#13b8bc",
  websiteSecondary: "#0f172a",
  websiteAccent: "#166534",
  sidebarBackground: "#0f172a",
  sidebarAccent: "#2dd4bf",
  sidebarText: "#e2e8f0",
};

function mergeTheme(partial?: Partial<AssociationTheme>): AssociationTheme {
  return {
    ...DEFAULT_ASSOCIATION_THEME,
    ...partial,
  };
}

export function loadAssociationTheme(): AssociationTheme {
  if (typeof window === "undefined") return DEFAULT_ASSOCIATION_THEME;
  try {
    const raw = window.localStorage.getItem(ASSOCIATION_THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_ASSOCIATION_THEME;
    const parsed = JSON.parse(raw) as Partial<AssociationTheme>;
    return mergeTheme(parsed);
  } catch {
    return DEFAULT_ASSOCIATION_THEME;
  }
}

export function saveAssociationTheme(
  partial: Partial<AssociationTheme>,
): AssociationTheme {
  const next = mergeTheme({ ...loadAssociationTheme(), ...partial });
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      ASSOCIATION_THEME_STORAGE_KEY,
      JSON.stringify(next),
    );
    window.dispatchEvent(new Event(THEME_UPDATE_EVENT));
  }
  return next;
}

export function applyWebsiteCssVariables(theme: AssociationTheme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--jood-website-primary", theme.websitePrimary);
  root.style.setProperty("--jood-website-secondary", theme.websiteSecondary);
  root.style.setProperty("--jood-website-accent", theme.websiteAccent);
  root.style.setProperty("--jood-dashboard-primary", theme.dashboardPrimary);
  root.style.setProperty("--jood-sidebar-bg", theme.sidebarBackground);
  root.style.setProperty("--jood-sidebar-accent", theme.sidebarAccent);
  root.style.setProperty("--jood-sidebar-text", theme.sidebarText);
  root.style.setProperty(
    "--jood-sidebar-border",
    `color-mix(in srgb, ${theme.sidebarText} 12%, ${theme.sidebarBackground})`,
  );
}
