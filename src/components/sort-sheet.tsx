import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { Eyebrow } from '@/components/ui';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';
import { SORT_OPTIONS, SortKey } from '@/lib/categories';

interface SortButtonProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

/** "Sırala" trigger plus a bottom sheet with the same options as the web select. */
export function SortButton({ value, onChange }: SortButtonProps) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const current = SORT_OPTIONS.find((o) => o.key === value)!;

  return (
    <>
      <Pressable onPress={() => setOpen(true)} hitSlop={8} style={styles.trigger}>
        <Feather name="sliders" size={13} color={Colors.neutral700} />
        <Text style={styles.triggerText}>{current.label}</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + Spacing.md }]}>
          <Eyebrow style={styles.sheetTitle}>Sırala</Eyebrow>
          {SORT_OPTIONS.map((option) => {
            const selected = option.key === value;
            return (
              <Pressable
                key={option.key}
                onPress={() => {
                  onChange(option.key);
                  setOpen(false);
                }}
                style={styles.option}>
                <Text style={[styles.optionText, selected && styles.optionSelected]}>{option.label}</Text>
                {selected ? <Feather name="check" size={16} color={Colors.black} /> : null}
              </Pressable>
            );
          })}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  triggerText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    letterSpacing: tracking(11, 0.1),
    color: Colors.neutral700,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  sheet: {
    backgroundColor: Colors.white,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  sheetTitle: {
    marginBottom: Spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.neutral200,
  },
  optionText: {
    fontFamily: Fonts.light,
    fontSize: 14,
    color: Colors.neutral600,
  },
  optionSelected: {
    fontFamily: Fonts.medium,
    color: Colors.black,
  },
});
