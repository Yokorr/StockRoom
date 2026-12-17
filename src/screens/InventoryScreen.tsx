import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { s } from '../theme';
import EquipmentRow from '../components/EquipmentRow';

type Props = { items: Equipment[]; onOpen: (item: Equipment) => void };

export default function InventoryScreen({ items, onOpen }: Props) {
  return (
    <View style={s.fill}>
      <View style={s.page}>
        <Text style={s.heading}>Inventory</Text>
        <Text style={s.badge}>
          {items.length} RECORDS   /   {items.filter((i) => i.available).length} AVAILABLE
        </Text>
      </View>

      <FlatList<Equipment>
        data={items}
        keyExtractor={(item) => item.id}
        style={s.fill}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <EquipmentRow
            item={item}
            showChevron
            onPress={() => onOpen(item)}
          />
        )}
        ListEmptyComponent={
          <View style={s.card}>
            <Text style={s.bold}>No equipment recorded</Text>
            <Text style={s.muted}>
              The inventory is currently empty. Add an equipment item to get started.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    gap: 10,
  },
});
