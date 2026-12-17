import { blank, type Equipment, type Values } from './models/equipment';

export function initialValues(item?: Equipment): Values {
  // TODO EXAM.5.2 Populate all five fields when editing.
  return blank;
}

export function save(items: Equipment[], values: Values, editId?: string): Equipment[] {
  // TODO EXAM.5.1 Create a record with a unique, stable ID when editId is absent.
  // TODO EXAM.5.3 Replace only the matching record immutably when editing.
  // TODO EXAM.5.4 Normalize values and return the next inventory for immediate display.
  return items;
}
