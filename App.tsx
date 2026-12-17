import { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Button } from './src/components/UI';
import { seed } from './src/data/equipment';
import type { Equipment, Values } from './src/models/equipment';
import { initialValues, save } from './src/inventory';
import InventoryScreen from './src/screens/InventoryScreen';
import EquipmentDetailsScreen from './src/screens/EquipmentDetailsScreen';
import EquipmentEditScreen from './src/screens/EquipmentEditScreen';
import Checks, { sample } from './src/screens/Checks';
import { s } from './src/theme';

const fonts = { Ionicons: require('@react-native-vector-icons/ionicons/fonts/Ionicons.ttf') };
type Page = 'Inventory' | 'Details' | 'Add' | 'Edit' | 'Checks' | 'Empty' | 'Test form';

export default function App() {
  const [loaded, error] = useFonts(fonts);
  const [items, setItems] = useState(seed);
  const [page, go] = useState<Page>('Inventory');
  const [selected, select] = useState(seed[0]);
  const [result, setResult] = useState('');
  const target = items.find(row => row.id === 'IT-041') ?? seed[0];

  function open(item: Equipment) {
    select(item);
    go('Details');
  }
  function commit(data: Values, id?: string) {
    setItems(current => save(current, data, id));
    go('Inventory');
  }
  function screen() {
    switch (page) {
      case 'Inventory':
        return <InventoryScreen items={items} onOpen={open} />;
      case 'Empty':
        return <InventoryScreen items={[]} onOpen={open} />;
      case 'Details':
        return <EquipmentDetailsScreen item={selected} onEdit={() => go('Edit')} />;
      case 'Checks':
        return <Checks target={target} latest={items[0] ?? seed[0]}
          empty={() => go('Empty')} detail={() => open(target)}
          edit={() => { select(target); go('Edit'); }}
          form={() => go('Test form')} createSample={() => commit(sample)}
          updateSample={() => commit(sample, target.id)} />;
      case 'Test form':
        return <EquipmentEditScreen initial={sample} onSave={data => {
          setResult(JSON.stringify(data));
          go('Inventory');
        }} />;
      default:
        return <EquipmentEditScreen initial={initialValues(page === 'Edit' ? selected : undefined)}
          onSave={data => commit(data, page === 'Edit' ? selected.id : undefined)} />;
    }
  }
  if (error) return <Text>Unable to load bundled icons. Restart Expo.</Text>;
  if (!loaded) return <ActivityIndicator />;
  return <SafeAreaProvider>
    <SafeAreaView style={s.surface}>
      <StatusBar style="dark" />
      <View style={[s.line, s.bar]}>
        <Text style={[s.bold, s.white, s.fill]}>{page === 'Inventory' ? 'StockRoom' : page}</Text>
        {page === 'Inventory' ? <>
          <Button secondary label="Checks" onPress={() => go('Checks')} />
          <Button label="+ Add" onPress={() => go('Add')} />
        </> : <Button secondary label="Inventory" onPress={() => go('Inventory')} />}
      </View>
      {page === 'Inventory' && result ? <View style={s.card}>
        <Text numberOfLines={3}>Form callback · {result}</Text>
        <Button secondary label="Dismiss" onPress={() => setResult('')} />
      </View> : null}
      {screen()}
    </SafeAreaView>
  </SafeAreaProvider>;
}
