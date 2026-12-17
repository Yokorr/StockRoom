import { FlatList, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { s } from '../theme';
import EquipmentRow from '../components/EquipmentRow';

type Props = { items: Equipment[]; onOpen: (item: Equipment) => void };
export default function InventoryScreen({ items, onOpen }: Props) {
  return <View style={s.fill}>
    <View style={s.page}>
      <Text style={s.heading}>Inventory</Text>
      <Text style={s.badge}>{items.length} RECORDS   /   {items.filter(i => i.available).length} AVAILABLE</Text>
    </View>
    {/* TODO EXAM.1.1 Render items with FlatList and EquipmentRow. */}
    {/* TODO EXAM.1.2 Supply stable keys. */}
    {/* TODO EXAM.1.3 Open the pressed record via onOpen. */}
    {/* TODO EXAM.1.4 Provide an empty message. */}
    <Text style={s.page}>Inventory preview · complete exercise 1</Text>

  </View>;
}
