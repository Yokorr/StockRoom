import { StyleSheet } from 'react-native';
export const ink = '#102D40';
export const teal = '#006B60';
export const s = StyleSheet.create({
  fill: { flex: 1 },
  page: { padding: 18, gap: 14 },
  stack: { gap: 8 },
  line: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  card: { padding: 14, gap: 8, backgroundColor: 'white', borderRadius: 16,
    borderColor: '#DCE5E9', borderWidth: 1 },
  badge: { color: teal, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  heading: { color: ink, fontWeight: '800', fontSize: 26 },
  bold: { color: ink, fontSize: 16, fontWeight: '700' },
  muted: { color: '#496273', fontSize: 14 },
  error: { color: '#A52325', fontWeight: '600' },
  input: { padding: 12, minHeight: 50, color: ink, fontSize: 16, backgroundColor: 'white',
    borderColor: '#879DA8', borderWidth: 1, borderRadius: 12 },
  button: { minHeight: 48, borderRadius: 12, padding: 12, justifyContent: 'center',
    alignItems: 'center', backgroundColor: teal },
  secondary: { backgroundColor: '#DAEDEB' },
  active: { backgroundColor: '#D8F4EB', borderColor: teal },
  pressed: { opacity: 0.62 },
  icon: { backgroundColor: '#E1F2F1', borderRadius: 14, width: 46, height: 46,
    alignItems: 'center', justifyContent: 'center' },
  bar: { paddingHorizontal: 16, paddingVertical: 10, backgroundColor: ink },
  white: { color: 'white' },
  surface: { flex: 1, backgroundColor: '#F1F5F7' },
});
