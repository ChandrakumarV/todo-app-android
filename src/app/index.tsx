import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AddTodoModal } from "@/components/todo/AddTodoModal";
import { TodoEmptyState } from "@/components/todo/TodoEmptyState";
import { TodoHeader } from "@/components/todo/TodoHeader";
import { TodoItemCard } from "@/components/todo/TodoItemCard";
import { TodoTabs } from "@/components/todo/TodoTabs";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { SPACING } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTodoStore } from "@/store/useTodoStore";
import { TodoItem, TodoTab } from "@/types/todo";

type PendingAction =
  | { type: "complete"; item: TodoItem }
  | { type: "moveToNew"; item: TodoItem }
  | { type: "delete"; item: TodoItem };

export default function TodoScreen() {
  const { colors, tabConfig } = useAppTheme();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const todos = useTodoStore((state) => state.todos);
  const activeTab = useTodoStore((state) => state.activeTab);
  const hasHydrated = useTodoStore((state) => state.hasHydrated);

  const setActiveTab = useTodoStore((state) => state.setActiveTab);
  const addTodo = useTodoStore((state) => state.addTodo);
  const toggleTodoCompleted = useTodoStore(
    (state) => state.toggleTodoCompleted
  );
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  const activeConfig = tabConfig[activeTab];

  const counts = useMemo<Record<TodoTab, number>>(
    () =>
      todos.reduce<Record<TodoTab, number>>(
        (acc, item) => {
          if (item.isCompleted) {
            acc.completed += 1;
          } else {
            acc.new += 1;
          }
          return acc;
        },
        { new: 0, completed: 0 }
      ),
    [todos]
  );

  const filteredTodos = useMemo(
    () =>
      todos.filter((item) =>
        activeTab === "completed" ? item.isCompleted : !item.isCompleted
      ),
    [todos, activeTab]
  );

  const handleToggleCompleted = (id: string, isCompleted: boolean) => {
    const target = todos.find((item) => item.id === id);
    if (!target) return;
    setPendingAction({
      type: isCompleted ? "complete" : "moveToNew",
      item: target,
    });
  };

  const handleRequestDelete = (id: string) => {
    const target = todos.find((item) => item.id === id);
    if (!target) return;
    setPendingAction({ type: "delete", item: target });
  };

  const handleConfirmAction = () => {
    if (!pendingAction) return;
    if (pendingAction.type === "complete") {
      toggleTodoCompleted(pendingAction.item.id, true);
    } else if (pendingAction.type === "moveToNew") {
      toggleTodoCompleted(pendingAction.item.id, false);
    } else {
      deleteTodo(pendingAction.item.id);
    }
    setPendingAction(null);
  };

  const dialogConfig = (() => {
    if (!pendingAction) return null;
    const { title } = pendingAction.item;
    if (pendingAction.type === "complete") {
      return {
        title: "Mark as completed?",
        message: `Are you sure "${title}" is finished?`,
        cancelLabel: "Not yet",
        confirmColor: colors.greenAccent,
      };
    }
    if (pendingAction.type === "moveToNew") {
      return {
        title: "Move back to New?",
        message: `Move "${title}" back to your New list?`,
        cancelLabel: "Cancel",
        confirmColor: colors.blue,
      };
    }
    return {
      title: "Delete task?",
      message: `Are you sure you want to delete "${title}"?`,
      cancelLabel: "Cancel",
      confirmColor: colors.rose,
    };
  })();

  const renderItem = ({ item }: { item: TodoItem }) => (
    <TodoItemCard
      item={item}
      onToggleCompleted={handleToggleCompleted}
      onDelete={handleRequestDelete}
    />
  );

  if (!hasHydrated) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bgNew }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.blue} />
          <Text style={[styles.loadingText, { color: colors.inkSecondary }]}>
            Loading your tasks...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: activeConfig.pageBgColor }]}
      edges={["top", "left", "right", "bottom"]}
    >
      <TodoHeader onPressAdd={() => setIsAddModalOpen(true)} />

      <TodoTabs
        activeTab={activeTab}
        counts={counts}
        onSelectTab={setActiveTab}
      />

      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<TodoEmptyState tab={activeTab} />}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />

      <AddTodoModal
        visible={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={addTodo}
      />

      <ConfirmDialog
        visible={dialogConfig !== null}
        title={dialogConfig?.title ?? ""}
        message={dialogConfig?.message ?? ""}
        confirmLabel="Yes"
        cancelLabel={dialogConfig?.cancelLabel ?? "Cancel"}
        confirmColor={dialogConfig?.confirmColor}
        onConfirm={handleConfirmAction}
        onCancel={() => setPendingAction(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
  },
  loadingText: {
    fontSize: 15,
    fontWeight: "600",
  },
  listContent: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
    flexGrow: 1,
  },
  separator: {
    height: SPACING.md,
  },
});
