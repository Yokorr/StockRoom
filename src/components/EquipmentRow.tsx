import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Equipment } from '../models/equipment';
import { categoryFor } from '../data/categories';
import { Icon, Status } from './UI';
import { s } from '../theme';

type Props = {
  item: Equipment;
  onPress?: () => void;
  selected?: boolean;
  showChevron?: boolean;
  titleLines?: number;
  subtitleLines?: number;
};

export default function EquipmentRow({
  item,
  selected = false,
  onPress,
  showChevron = false,
  titleLines = 1,
  subtitleLines = 2,
}: Props) {
  const content = (
    <View style={[s.card, s.line, selected && s.active]}>
      <View style={[s.icon, styles.media]}>
        <Icon name={categoryFor(item.categoryId)?.icon ?? 'cube-outline'} />
      </View>

      <View style={styles.copy}>
        <Text style={s.bold} numberOfLines={titleLines} ellipsizeMode="tail">
          {item.name}
        </Text>
        {item.description ? (
          <Text
            style={s.muted}
            numberOfLines={subtitleLines}
            ellipsizeMode="tail"
          >
            {item.description}
          </Text>
        ) : null}
        <Text style={s.muted}>
          {item.id} · Qty {item.quantity}
        </Text>
        <Status available={item.available} />
      </View>

      {showChevron && onPress ? (
        <View style={styles.chevron}>
          <Ionicons
            name="chevron-forward"
            size={22}
            color="#496273"
            accessible={false}
            importantForAccessibility="no"
          />
        </View>
      ) : null}
    </View>
  );

  return onPress ? (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={[
        item.name,
        item.description,
        'Quantity ' + item.quantity,
        item.available ? 'Available' : 'On hold',
      ].join('. ')}
      style={({ pressed }) => pressed && s.pressed}
    >
      {content}
    </Pressable>
  ) : (
    content
  );
}

const styles = StyleSheet.create({
  media: { flexShrink: 0 },
  copy: { flex: 1, minWidth: 0, gap: 5 },
  chevron: { flexShrink: 0 },
});
