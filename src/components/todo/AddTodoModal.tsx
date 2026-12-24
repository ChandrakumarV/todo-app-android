import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { SpatialButton } from "@/components/ui/SpatialButton";
import { BORDERS, SPACING } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface AddTodoModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (title: string) => void;
}

/**
 * Simple modal dialog with black/white primary action for adding a new task.
 */
export function AddTodoModal({
  visible,
  onClose,
  onSubmit,
}: AddTodoModalProps) {
  const { colors } = useAppTheme();
  const [title, setTitle] = useState("");
  const canSubmit = title.trim().length > 0;

  const handleClose = () => {
    setTitle("");
    onClose();
  };

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setTitle("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable
          style={[styles.overlay, { backgroundColor: colors.modalOverlay }]}
          onPress={handleClose}
        >
          <Pressable
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderCard,
              },
            ]}
            onPress={() => undefined}
          >
            <Text style={[styles.heading, { color: colors.ink }]}>
              New Task
            </Text>

            <TextInput
              value={title}
              onChangeText={setTitle}
              onSubmitEditing={handleSubmit}
              placeholder="What needs to be done?"
              placeholderTextColor={colors.mutedInk}
              autoFocus
              returnKeyType="done"
              maxLength={120}
              selectionColor={colors.ink}
              style={[
                styles.input,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderColor: colors.borderCard,
                  color: colors.ink,
                },
              ]}
              accessibilityLabel="Task title"
            />

            <View style={styles.actionsRow}>
              <SpatialButton
                label="Cancel"
                onPress={handleClose}
                backgroundColor={colors.surfaceSubtle}
                borderColor={colors.borderCard}
                textColor={colors.inkSecondary}
                borderRadius={BORDERS.radiusPill}
                style={styles.button}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              />

              <SpatialButton
                label="Add Task"
                onPress={handleSubmit}
                disabled={!canSubmit}
                backgroundColor={colors.ink}
                borderColor={colors.ink}
                textColor={colors.activeCountText}
                borderRadius={BORDERS.radiusPill}
                style={styles.button}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              />
            </View>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: SPACING.xl,
  },
  card: {
    borderWidth: BORDERS.hairline,
    borderRadius: BORDERS.radiusLg,
    padding: SPACING.xl,
    gap: SPACING.lg,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  input: {
    borderWidth: BORDERS.hairline,
    borderRadius: BORDERS.radiusMd,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: "500",
  },
  actionsRow: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  button: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 12,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: "700",
  },
});
