import { useFormikContext } from 'formik';
import * as Yup from 'yup';
import { ScrollView, Switch, Text, View } from 'react-native';
import {
  AppForm,
  AppFormField,
  ErrorMessage,
  SubmitButton,
} from '../components/forms';
import CategoryPicker from '../components/CategoryPicker';
import type { Values } from '../models/equipment';
import { categories } from '../data/categories';
import { s } from '../theme';

const categoryIds = categories.map((category) => category.id);

export const schema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is required.')
    .min(3, 'Name must be at least 3 characters.')
    .max(80, 'Name must be 80 characters or fewer.'),
  quantity: Yup.string()
    .required('Quantity is required.')
    .matches(
      /^[1-9][0-9]{0,2}$/,
      'Enter a whole number from 1 to 999 without spaces.',
    ),
  categoryId: Yup.string()
    .required('Category is required.')
    .oneOf(categoryIds, 'Select a valid category.'),
  description: Yup.string().max(
    300,
    'Description must be 300 characters or fewer.',
  ),
  available: Yup.boolean().required(),
});

function Fields() {
  const { values, setFieldValue, setFieldTouched } =
    useFormikContext<Values>();

  return (
    <>
      <AppFormField
        name="name"
        label="Name"
        placeholder="e.g. ThinkPad P16"
      />
      <AppFormField
        name="quantity"
        label="Quantity"
        placeholder="1 - 999"
        keyboardType="number-pad"
      />
      <View style={s.stack}>
        <CategoryPicker
          value={values.categoryId}
          onChange={(id) => {
            void setFieldValue('categoryId', id, true);
            void setFieldTouched('categoryId', true, false);
          }}
        />
        <ErrorMessage name="categoryId" />
      </View>
      <AppFormField
        name="description"
        label="Description"
        placeholder="Optional notes, location or accessories"
        multiline
        textAlignVertical="top"
      />
      <View style={s.line}>
        <Text style={[s.bold, s.fill]}>Available</Text>
        <Switch
          accessibilityLabel="Available"
          value={values.available}
          onValueChange={(nextValue) => {
            void setFieldValue('available', nextValue);
          }}
        />
      </View>
      <SubmitButton />
    </>
  );
}

type Props = { initial: Values; onSave: (values: Values) => void };

export default function EquipmentEditScreen({ initial, onSave }: Props) {
  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <AppForm initial={initial} schema={schema} onSubmit={onSave}>
        <Fields />
      </AppForm>
    </ScrollView>
  );
}
