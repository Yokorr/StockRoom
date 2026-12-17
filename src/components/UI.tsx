import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Pressable, Text, View } from 'react-native';
import type { Category } from '../models/equipment';
import { s, teal } from '../theme';

export function Icon({ name }: { name: Category['icon'] }) {
  return <Ionicons accessible={false} importantForAccessibility="no" name={name} size={23} color={teal} />;
}
export function Button({ label, onPress, secondary }: {
  label: string; onPress: () => void; secondary?: boolean;
}) {
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={({ pressed }) => [s.button, secondary && s.secondary, pressed && s.pressed]}>
    <Text style={[s.bold, !secondary && s.white]}>{label}</Text>
  </Pressable>;
}
export function Status({ available }: { available: boolean }) {
  return <View><Text style={[s.badge, !available && s.muted]}>
    {available ? 'AVAILABLE' : 'ON HOLD'}
  </Text></View>;
}
