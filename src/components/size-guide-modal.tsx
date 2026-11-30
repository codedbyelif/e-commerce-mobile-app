import { Feather } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/text';
import { Colors, Fonts, Spacing, tracking } from '@/constants/theme';

const ROWS = [
  ['XS', '80-84 cm', '60-64 cm'],
  ['S', '84-88 cm', '64-68 cm'],
  ['M', '88-92 cm', '68-72 cm'],
  ['L', '92-96 cm', '72-76 cm'],
];

export function SizeGuideModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Beden Rehberi</Text>
          <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Kapat">
            <Feather name="x" size={20} color={Colors.black} />
          </Pressable>
        </View>
        <View style={styles.table}>
          <View style={[styles.row, styles.headRow]}>
            {['Beden', 'Göğüs', 'Bel'].map((h, i) => (
              <Text key={h} style={[styles.headCell, i > 0 && styles.center]}>
                {h}
              </Text>
            ))}
          </View>
          {ROWS.map(([size, chest, waist]) => (
            <View key={size} style={styles.row}>
              <Text style={[styles.cell, styles.sizeCell]}>{size}</Text>
              <Text style={[styles.cell, styles.center]}>{chest}</Text>
              <Text style={[styles.cell, styles.center]}>{waist}</Text>
            </View>
          ))}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral100,
  },
  title: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    letterSpacing: tracking(13, 0.25),
    textTransform: 'uppercase',
    color: Colors.black,
  },
  table: {
    padding: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral50,
    paddingVertical: 12,
  },
  headRow: {
    borderBottomColor: Colors.neutral200,
  },
  headCell: {
    flex: 1,
    fontFamily: Fonts.medium,
    fontSize: 10,
    letterSpacing: tracking(10, 0.2),
    color: Colors.neutral400,
    textTransform: 'uppercase',
  },
  cell: {
    flex: 1,
    fontFamily: Fonts.light,
    fontSize: 13,
    color: Colors.neutral600,
  },
  sizeCell: {
    fontFamily: Fonts.medium,
  },
  center: {
    textAlign: 'center',
  },
});
