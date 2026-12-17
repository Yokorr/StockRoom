import { ScrollView, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { categoryFor } from '../data/categories';
import { Button, Status } from '../components/UI';
import { s } from '../theme';

export default function EquipmentDetailsScreen({ item, onEdit }: {
  item: Equipment; onEdit: () => void;
}) {
  return <ScrollView contentContainerStyle={s.page}>
    <Text style={s.badge}>{item.id}   /   {categoryFor(item.categoryId)?.label}</Text>
    <Text style={s.heading}>{item.name}</Text>
    <View style={s.card}>
      <Status available={item.available} />
      <Text style={s.bold}>Quantity · {item.quantity}</Text>
      <Text style={s.muted}>{item.description || 'No description'}</Text>
    </View>
    <Button label="Edit equipment" onPress={onEdit} />
  </ScrollView>;
}
