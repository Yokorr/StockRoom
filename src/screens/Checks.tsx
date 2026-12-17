import { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { Button } from '../components/UI';
import EquipmentRow from '../components/EquipmentRow';
import CategoryPicker from '../components/CategoryPicker';
import type { Equipment, Values } from '../models/equipment';
import { s } from '../theme';

export const sample: Values = {
  name: '  Studio hub  ', quantity: '7', categoryId: 'extra',
  description: 'Travel case included.', available: false,
};
type Props = {
  target: Equipment; latest: Equipment;
  empty: () => void; detail: () => void; edit: () => void; form: () => void;
  createSample: () => void; updateSample: () => void;
};
export default function Checks(props: Props) {
  const [id, setId] = useState('display');
  const [message, setMessage] = useState('Tap an active row');
  return <ScrollView contentContainerStyle={s.page}>
    <Text style={s.badge}>01   /   INVENTORY</Text>
    <Button secondary label="Empty inventory" onPress={props.empty} />
    <Button secondary label="Open IT-041" onPress={props.detail} />
    <Text style={s.badge}>03   /   CATEGORY · {id || 'NONE'}</Text>
    <CategoryPicker value={id} onChange={setId} />
    <Text style={s.badge}>04   /   FORM</Text>
    <Button secondary label="Test form with category" onPress={props.form} />
    <Text style={s.badge}>05   /   RECORDS</Text>
    <Button secondary label="Edit IT-041" onPress={props.edit} />
    <Button label="Create sample" onPress={props.createSample} />
    <Button label="Apply sample to IT-041" onPress={props.updateSample} />
    <Text selectable style={s.muted}>First record · {JSON.stringify(props.latest)}</Text>
    <Text selectable style={s.muted}>IT-041 · {JSON.stringify(props.target)}</Text>
    <Text style={s.badge}>02   /   ROWS</Text>
    <Text>{message}</Text>
    <EquipmentRow item={props.target} selected showChevron onPress={() => setMessage('First pressed')} />
    <EquipmentRow item={props.target} titleLines={2} subtitleLines={1} onPress={() => setMessage('Second pressed')} />
    <EquipmentRow item={props.target} showChevron />
    <EquipmentRow item={props.target} />
  </ScrollView>;
}
