interface NavPage {
  slug: string;
  title: string;
}

interface NavGroup {
  label: string;
  pages: NavPage[];
}

/**
 * Sidebar order and page titles. Every slug maps to a page module in
 * pages/index.ts, which supplies the component list via `meta.components`.
 */
export const navigation: NavGroup[] = [
  {
    label: "Overview",
    pages: [
      { slug: "", title: "Introduction" },
      { slug: "installation", title: "Installation" },
      { slug: "theming", title: "Styling & theming" },
    ],
  },
  {
    label: "Foundations",
    pages: [
      { slug: "colors", title: "Colours" },
      { slug: "typography", title: "Typography" },
      { slug: "icons", title: "Icons" },
    ],
  },
  {
    label: "Components",
    pages: [
      { slug: "actions", title: "Actions" },
      { slug: "forms-inputs", title: "Forms — inputs & pickers" },
      { slug: "forms-selection", title: "Forms — selection & filters" },
      { slug: "layout", title: "Layout" },
      { slug: "feedback", title: "Feedback & status" },
      { slug: "overlays", title: "Overlays" },
      { slug: "data", title: "Data display" },
      { slug: "navigation", title: "Navigation & shell" },
      { slug: "media", title: "Media" },
      { slug: "patterns", title: "Patterns" },
      { slug: "charts", title: "Charts" },
      { slug: "utilities", title: "Primitives & utilities" },
    ],
  },
];

export const orderedPages: NavPage[] = navigation.flatMap((group) => group.pages);
