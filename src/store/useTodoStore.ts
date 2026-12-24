import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { TODO_STORAGE_KEY } from "@/constants/todo";
import { TodoItem, TodoTab } from "@/types/todo";

interface TodoStoreState {
  todos: TodoItem[];
  activeTab: TodoTab;
  hasHydrated: boolean;

  setActiveTab: (tab: TodoTab) => void;
  addTodo: (title: string) => void;
  toggleTodoCompleted: (id: string, isCompleted: boolean) => void;
  deleteTodo: (id: string) => void;
  setHasHydrated: (value: boolean) => void;
}

/**
 * Legacy v1 todo shape migrated cleanly to the boolean isCompleted flag.
 */
interface LegacyTodoItem {
  id: string;
  title: string;
  isCompleted?: boolean;
  status?: string;
}

interface PersistedStateV1 {
  todos?: LegacyTodoItem[];
  activeTab?: string;
}

/**
 * Generates a short, readable ID for each todo item.
 */
function createTodoId(): string {
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  const randomPart = Math.random().toString(36).slice(2, 4).toUpperCase();
  return `${timePart}${randomPart}`;
}

export const useTodoStore = create<TodoStoreState>()(
  persist(
    (set, get) => ({
      todos: [],
      activeTab: "new",
      hasHydrated: false,

      setActiveTab: (tab) => set({ activeTab: tab }),

      addTodo: (rawTitle) => {
        const title = rawTitle.trim();
        if (!title) return;

        const { todos } = get();
        const newTodo: TodoItem = {
          id: createTodoId(),
          title,
          isCompleted: false,
        };

        set({
          todos: [newTodo, ...todos],
          activeTab: "new",
        });
      },

      toggleTodoCompleted: (id, isCompleted) => {
        const { todos } = get();
        set({
          todos: todos.map((item) =>
            item.id === id ? { ...item, isCompleted } : item
          ),
        });
      },

      deleteTodo: (id) => {
        const { todos } = get();
        set({
          todos: todos.filter((item) => item.id !== id),
        });
      },

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: TODO_STORAGE_KEY,
      version: 2,
      storage: createJSONStorage(() => AsyncStorage),
      migrate: (persistedState) => {
        const legacy = (persistedState ?? {}) as PersistedStateV1;
        const migratedTodos: TodoItem[] = (legacy.todos ?? []).map((item) => ({
          id: item.id,
          title: item.title,
          isCompleted:
            typeof item.isCompleted === "boolean"
              ? item.isCompleted
              : item.status === "completed",
        }));

        const migratedTab: TodoTab =
          legacy.activeTab === "completed" ? "completed" : "new";

        return {
          todos: migratedTodos,
          activeTab: migratedTab,
        };
      },
      partialize: (state) => ({
        todos: state.todos,
        activeTab: state.activeTab,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
