import type { ComponentProps } from 'react';
import type { Ionicons } from '@react-native-vector-icons/ionicons';

export type Category = {
  id: string;
  label: string;
  icon: ComponentProps<typeof Ionicons>['name'];
};
export type Equipment = {
  id: string;
  name: string;
  quantity: number;
  categoryId: string;
  description: string;
  available: boolean;
};
export type Values = Omit<Equipment, 'id' | 'quantity'> & { quantity: string };
export const blank: Values = {
  name: '', quantity: '', categoryId: '', description: '', available: true,
};
