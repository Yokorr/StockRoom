import { Formik, useField, useFormikContext } from 'formik';
import type { ReactNode } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import type { AnyObjectSchema } from 'yup';
import type { Values } from '../models/equipment';
import { s } from '../theme';
import { Button } from './UI';

export function AppForm({ initial, schema, onSubmit, children }: {
  initial: Values; schema: AnyObjectSchema; onSubmit: (data: Values) => void; children: ReactNode;
}) {
  return <Formik initialValues={initial} validationSchema={schema}
    onSubmit={(data, helpers) => { onSubmit(data); helpers.setSubmitting(false); }}>
    <View style={s.page}>{children}</View>
  </Formik>;
}
export function ErrorMessage({ name }: { name: keyof Values }) {
  const [, meta] = useField(name);
  return meta.touched && meta.error
    ? <Text accessibilityLiveRegion="polite" style={s.error}>{meta.error}</Text> : null;
}
export function AppFormField({ name, label, ...props }: TextInputProps & {
  name: 'name' | 'quantity' | 'description'; label: string;
}) {
  const { values, handleChange, handleBlur } = useFormikContext<Values>();
  return <View style={s.stack}>
    <Text style={s.bold}>{label}</Text>
    <TextInput {...props} style={s.input} accessibilityLabel={label} value={values[name]}
      onChangeText={handleChange(name)} onBlur={handleBlur(name)} />
    <ErrorMessage name={name} />
  </View>;
}
export function SubmitButton() {
  const { submitForm } = useFormikContext<Values>();
  return <Button label="Save equipment" onPress={() => void submitForm()} />;
}
