import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, categoryFor } from '../data/categories';
import type { Category } from '../models/equipment';
import { s } from '../theme';
import { Button, Icon } from './UI';

type Props = { value: string; onChange: (id: string) => void };

export default function CategoryPicker({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);

  function dismiss() {
    setVisible(false);
  }

  function choose(item: Category) {
    onChange(item.id);
    setVisible(false);
  }

  function option(item: Category) {
    const selected = item.id === value;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.label}
        accessibilityState={{ selected }}
        onPress={() => choose(item)}
        style={({ pressed }) => [
          s.card,
          s.line,
          selected && s.active,
          pressed && s.pressed,
        ]}
      >
        <Icon name={item.icon} />
        <Text style={[s.bold, styles.optionLabel]}>{item.label}</Text>
        {selected ? <Text style={s.badge}>SELECTED</Text> : null}
      </Pressable>
    );
  }

  const label = categoryFor(value)?.label ?? 'Choose a category';

  return (
    <View style={s.stack}>
      <Button
        secondary
        label={'Category · ' + label}
        onPress={() => setVisible(true)}
      />
      <Modal visible={visible} animationType="slide" onRequestClose={dismiss}>
        <SafeAreaView style={[s.surface, s.page]} accessibilityViewIsModal>
          <Text style={s.heading}>Category</Text>
          <FlatList<Category>
            data={categories}
            extraData={value}
            keyExtractor={(item) => item.id}
            style={s.fill}
            contentContainerStyle={s.stack}
            renderItem={({ item }) => option(item)}
          />
          <Button secondary label="Cancel" onPress={dismiss} />
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  optionLabel: {
    flex: 1,
    minWidth: 0,
  },
});
