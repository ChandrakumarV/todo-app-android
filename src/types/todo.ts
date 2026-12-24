/**
 * Tabs available in the app.
 */
export type TodoTab = "new" | "completed";

/**
 * Core todo item shape stored locally using a boolean completion flag.
 */
export interface TodoItem {
  id: string;
  title: string;
  isCompleted: boolean;
}

/**
 * Metadata for rendering each tab, dynamic background, and button tint.
 */
export interface TabConfig {
  tab: TodoTab;
  label: string;
  pageBgColor: string;
  accentColor: string;
  softColor: string;
  borderColor: string;
  emptyTitle: string;
  emptySubtitle: string;
}
