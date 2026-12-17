import { blank, type Equipment, type Values } from './models/equipment';

let nextSequence = 105;

function createId(items: Equipment[]): string {
  const existing = new Set(items.map((item) => item.id));
  let candidate = `IT-${nextSequence}`;
  while (existing.has(candidate)) {
    nextSequence += 1;
    candidate = `IT-${nextSequence}`;
  }
  nextSequence += 1;
  return candidate;
}

export function initialValues(item?: Equipment): Values {
  if (!item) {
    return { ...blank };
  }
  return {
    name: item.name,
    quantity: String(item.quantity),
    categoryId: item.categoryId,
    description: item.description,
    available: item.available,
  };
}

export function save(
  items: Equipment[],
  values: Values,
  editId?: string,
): Equipment[] {
  const normalized = {
    name: values.name.trim(),
    quantity: Number(values.quantity),
    categoryId: values.categoryId,
    description: values.description,
    available: Boolean(values.available),
  };

  if (editId) {
    return items.map((item) =>
      item.id === editId ? { ...item, ...normalized, id: item.id } : item,
    );
  }

  return [{ id: createId(items), ...normalized }, ...items];
}
