import { useState } from 'react';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, categoryFor } from '../data/categories';
import type { Category } from '../models/equipment';
import { s } from '../theme';
import { Button, Icon } from './UI';

type Props = { value: string; onChange: (id: string) => void };
export default function CategoryPicker({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);
  function dismiss() {
    // TODO EXAM.3.3 Fix the starter's destructive cancellation on both dismissal routes.
    onChange('');
    setVisible(false);
  }
  function choose(item: Category) {
    // TODO EXAM.3.2 Notify the parent and close the modal.
  }
  function option(item: Category) {
    // TODO EXAM.3.4 Show selection on trigger and options, including accessible state.
    return <Pressable accessibilityRole="button" onPress={() => choose(item)} style={[s.card, s.line]}>
      <Icon name={item.icon} /><Text style={s.bold}>{item.label}</Text>
    </Pressable>;
  }
  const label = 'Choose a category';
  return <View style={s.stack}>
    <Button secondary label={'Category · ' + label} onPress={() => setVisible(true)} />
    <Modal visible={visible} animationType="slide" onRequestClose={dismiss}>
      <SafeAreaView style={[s.surface, s.page]}>
        <Text style={s.heading}>Category</Text>
        {/* TODO EXAM.3.1 Render all categories with option inside this modal. */}
        <Text>Category options pending</Text>

        <Button secondary label="Cancel" onPress={dismiss} />
      </SafeAreaView>
    </Modal>
  </View>;
}
