import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { Text } from '@/components/text';
import { Colors, Fonts, tracking } from '@/constants/theme';

interface ToastProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Dark snackbar that slides up from the bottom; render it conditionally to show/hide. */
export function Toast({ message, actionLabel, onAction }: ToastProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(250)}
      exiting={FadeOutDown.duration(200)}
      style={styles.toast}>
      <View style={styles.message}>
        <Feather name="check" size={15} color={Colors.white} />
        <Text style={styles.text}>{message}</Text>
      </View>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} hitSlop={10}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.ink,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginHorizontal: 20,
    marginBottom: 12,
    shadowColor: Colors.black,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  message: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  text: {
    fontFamily: Fonts.regular,
    fontSize: 13,
    color: Colors.white,
  },
  action: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.15),
    color: Colors.white,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
});
