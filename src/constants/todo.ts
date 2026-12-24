import { AppColors } from "@/constants/theme";
import { TabConfig, TodoTab } from "@/types/todo";

/**
 * AsyncStorage key kept stable so existing persisted tasks remain intact.
 */
export const TODO_STORAGE_KEY = "neobrutal-todo-storage-v1";

/**
 * Ordered list of tabs displayed in the app.
 */
export const TAB_ORDER: TodoTab[] = ["new", "completed"];

/**
 * Builds tab metadata for the active light or dark color palette.
 */
export function getTabConfig(colors: AppColors): Record<TodoTab, TabConfig> {
  return {
    new: {
      tab: "new",
      label: "New",
      pageBgColor: colors.bgNew,
      accentColor: colors.blue,
      softColor: colors.blueSoft,
      borderColor: colors.blueBorder,
      emptyTitle: "All caught up",
      emptySubtitle: "Tap + Add at the top whenever a new task comes up.",
    },
    completed: {
      tab: "completed",
      label: "Completed",
      pageBgColor: colors.bgCompleted,
      accentColor: colors.greenAccent,
      softColor: colors.greenSoft,
      borderColor: colors.greenBorder,
      emptyTitle: "No completed tasks yet",
      emptySubtitle: "Finished tasks will appear neatly here.",
    },
  };
}
