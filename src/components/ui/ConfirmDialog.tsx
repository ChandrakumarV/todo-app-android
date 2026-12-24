import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { SpatialButton } from "@/components/ui/SpatialButton";
import { BORDERS, SPACING } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmColor?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Reusable themed confirmation dialog supporting Light and Dark Mode.
 */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmColor,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const { colors } = useAppTheme();
  const effectiveConfirmColor = confirmColor ?? colors.greenAccent;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable
        style={[styles.overlay, { backgroundColor: colors.modalOverlay }]}
        onPress={onCancel}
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
          <Text style={[styles.title, { color: colors.ink }]}>{title}</Text>
          <Text style={[styles.message, { color: colors.inkSecondary }]}>
            {message}
          </Text>

          <View style={styles.actionsRow}>
            <SpatialButton
              label={cancelLabel}
              onPress={onCancel}
              backgroundColor={colors.surfaceSubtle}
              borderColor={colors.borderCard}
              textColor={colors.inkSecondary}
              borderRadius={BORDERS.radiusPill}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            />

            <SpatialButton
              label={confirmLabel}
              onPress={onConfirm}
              backgroundColor={effectiveConfirmColor}
              borderColor={effectiveConfirmColor}
              textColor={colors.activeCountText}
              borderRadius={BORDERS.radiusPill}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: SPACING.xl,
  },
  card: {
    borderWidth: BORDERS.hairline,
    borderRadius: BORDERS.radiusLg,
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  message: {
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 22,
  },
  actionsRow: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.sm,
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
