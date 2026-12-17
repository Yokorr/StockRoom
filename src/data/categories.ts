import type { Category } from '../models/equipment';
export const categories: Category[] = [
  { id: 'pc', label: 'Computers', icon: 'laptop-outline' },
  { id: 'display', label: 'Displays', icon: 'desktop-outline' },
  { id: 'input', label: 'Keyboards', icon: 'keypad-outline' },
  { id: 'net', label: 'Networking', icon: 'wifi-outline' },
  { id: 'extra', label: 'Accessories', icon: 'headset-outline' },
];
export const categoryFor = (id: string) => categories.find(c => c.id === id);
