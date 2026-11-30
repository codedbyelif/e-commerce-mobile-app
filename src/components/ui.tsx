import { Feather } from '@expo/vector-icons';
import { ComponentProps, ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import { MenuButton } from '@/components/menu-button';
import { Text } from '@/components/text';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';

/** Small, widely tracked uppercase label used above headings across the site. */
export function Eyebrow({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.eyebrow, style]}>{children}</Text>;
}

export function Heading({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.heading, style]}>{children}</Text>;
}

/** Large tab-screen title with the hamburger menu on the right. */
export function TabTitle({ children }: { children: ReactNode }) {
  return (
    <View style={styles.tabTitle}>
      <Heading>{children}</Heading>
      <MenuButton />
    </View>
  );
}

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'solid' | 'outline';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({ label, onPress, variant = 'solid', disabled, loading, style }: ButtonProps) {
  const solid = variant === 'solid';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        solid ? styles.buttonSolid : styles.buttonOutline,
        disabled && (solid ? styles.buttonSolidDisabled : styles.buttonOutlineDisabled),
        pressed && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={solid ? Colors.white : Colors.black} />
      ) : (
        <Text
          style={[
            styles.buttonLabel,
            { color: solid ? Colors.white : Colors.black },
            disabled && { color: Colors.neutral400 },
          ]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

interface EmptyStateProps {
  icon: ComponentProps<typeof Feather>['name'];
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.empty}>
      <Feather name={icon} size={36} color={Colors.neutral300} />
      <Text style={styles.emptyTitle}>{title}</Text>
      {message ? <Text style={styles.emptyMessage}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="outline" style={styles.emptyAction} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    fontFamily: Fonts.regular,
    fontSize: 11,
    letterSpacing: tracking(11, 0.3),
    color: Colors.neutral400,
    textTransform: 'uppercase',
  },
  heading: {
    fontFamily: Fonts.serif,
    fontSize: 28,
    letterSpacing: tracking(28, 0.03),
    color: Colors.ink,
  },
  tabTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    height: 52,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSolid: {
    backgroundColor: Colors.black,
  },
  buttonOutline: {
    borderWidth: 1,
    borderColor: Colors.black,
  },
  buttonSolidDisabled: {
    backgroundColor: Colors.neutral100,
  },
  buttonOutlineDisabled: {
    borderColor: Colors.neutral200,
  },
  buttonLabel: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.25),
    textTransform: 'uppercase',
  },
  pressed: {
    opacity: 0.75,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 96,
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
    color: Colors.ink,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  emptyMessage: {
    fontFamily: Fonts.light,
    fontSize: 13,
    color: Colors.neutral400,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyAction: {
    marginTop: Spacing.md,
    alignSelf: 'stretch',
  },
});
