import { useFormikContext } from 'formik';
import * as Yup from 'yup';
import { ScrollView, Switch, Text, View } from 'react-native';
import { AppForm, AppFormField, ErrorMessage, SubmitButton } from '../components/forms';
import CategoryPicker from '../components/CategoryPicker';
import type { Values } from '../models/equipment';
import { categories } from '../data/categories';
import { s } from '../theme';

export const schema = Yup.object({
  // TODO EXAM.4.1 Validate name and quantity.
  // TODO EXAM.4.2 Validate categoryId and description.
});

function Fields() {
  const { values, setFieldValue } = useFormikContext<Values>();
  return <>
    {/* TODO EXAM.4.3 Connect all text fields and the picker. */}
    <Text>Fields pending</Text>
    <View style={s.line}>
      <Text style={[s.bold, s.fill]}>Available</Text>
      {/* TODO EXAM.4.4 Control this switch from Formik. */}
      <Switch accessibilityLabel="Available" value={false} />
    </View>
    {/* TODO EXAM.4.5 Show category errors, enable validated submission and wire onSave below. */}
    <Text>Save pending</Text>
  </>;
}

type Props = { initial: Values; onSave: (values: Values) => void };
export default function EquipmentEditScreen({ initial, onSave }: Props) {
  return <ScrollView keyboardShouldPersistTaps="handled">
    <AppForm initial={initial} schema={schema} onSubmit={() => {}}>
      <Fields />
    </AppForm>
  </ScrollView>;
}
