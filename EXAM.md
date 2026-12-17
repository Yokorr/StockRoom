# Practical Exam — StockRoom

**ESTIAM · 4XMOBIL · Year 4 · Individual work · 90 minutes · 20 points**

Complete an in-memory computer equipment inventory. You may consult previous classroom exercises and documentation. No server, account, persistence, deletion or navigation library is required. Each numbered task earns one point. Work in any order.

## Start and scope

Use Node.js 24 and npm 11 with an Android emulator or device running Expo Go for SDK 58. From the directory containing package.json run the following commands.

~~~sh
npm ci
npx expo start
~~~

Press a for Android or scan the QR code on the same network. Use npx expo start --clear after stopping Metro if the cache is stale.

The starter opens with an inventory placeholder. Checks provides independent scenarios. Use the Inventory header button to return. The unfinished picker deliberately clears on cancellation. The starter has unused imports and variables for your work. They are lint warnings.

Edit only these five files. All other code, data and configuration are supplied.

- [src/screens/InventoryScreen.tsx](src/screens/InventoryScreen.tsx)
- [src/components/EquipmentRow.tsx](src/components/EquipmentRow.tsx)
- [src/components/CategoryPicker.tsx](src/components/CategoryPicker.tsx)
- [src/screens/EquipmentEditScreen.tsx](src/screens/EquipmentEditScreen.tsx)
- [src/inventory.ts](src/inventory.ts)

## Contracts

Equipment has a stable string id, string name, numeric quantity, string categoryId, string description and boolean available. Values omits id and keeps quantity as text during editing. Empty description is an empty string. Categories use pc, display, input, net or extra. CategoryPicker receives value and reports a string ID via onChange. The supplied App stores the collection returned by save and handles screen changes.

## 1 · Complete the Inventory List (4 points)

`src/screens/InventoryScreen.tsx`

Suggested time · 12 minutes

- **EXAM.1.1 · 1 point** — Display the supplied items with FlatList and the reusable EquipmentRow. Request the chevron on inventory rows.
- **EXAM.1.2 · 1 point** — Use each equipment ID as its stable list key.
- **EXAM.1.3 · 1 point** — Call onOpen with the pressed record.
- **EXAM.1.4 · 1 point** — Show an informative empty message only when there are no records.

Use Checks → Empty inventory to pass an empty array. Open IT-041 directly through Checks if your list is unfinished.

## 2 · Improve the Inventory Rows (3 points)

`src/components/EquipmentRow.tsx`

Suggested time · 10 minutes

- **EXAM.2.1 · 1 point** — Keep the leading icon at its supplied size and allow the text column to contract on narrow displays.
- **EXAM.2.2 · 1 point** — Use titleLines and subtitleLines with defaults of 1 and 2. Apply numberOfLines and tail ellipses to both texts without changing stored strings.
- **EXAM.2.3 · 1 point** — Show the decorative chevron only if showChevron is requested and onPress exists. Preserve press behavior, label and selected styling.

Scroll to Rows in Checks before changing IT-041. In order, the previews are active with arrow requested, active without request, passive with request and passive without request. Only the first gets an arrow. The second uses limits of two and one. Verify full strings in Details.

## 3 · Complete the Category Picker (4 points)

`src/components/CategoryPicker.tsx`

Suggested time · 15 minutes

- **EXAM.3.1 · 1 point** — Render all predefined categories inside the supplied modal using the option component.
- **EXAM.3.2 · 1 point** — Selecting an option must send its stable ID through onChange and close the modal.
- **EXAM.3.3 · 1 point** — Cancel and Android Back must close without changing the prior value. Correct the destructive starter behavior.
- **EXAM.3.4 · 1 point** — Derive the trigger label and visible selected option from value. Expose selected state to accessibility. Keep the parent as sole owner of the ID.

Checks → Category starts at Displays. It reports the parent ID. Select a different option, reopen, cancel and repeat with Android Back. A single list is enough.

## 4 · Validate the Equipment Form (5 points)

`src/screens/EquipmentEditScreen.tsx`

Suggested time · 27 minutes

Name is required and must contain 3–80 characters after trimming. Quantity must be a string of 1–3 ASCII digits starting with 1–9, representing 1 through 999. Reject blank or whitespace, surrounding spaces, 0, 01, +1, -1, 1.5, 1e2, abc, 12abc and 1000. A numeric keypad alone does not validate. Category must match a supplied ID. Description is optional through 300 characters. Available is a boolean.

- **EXAM.4.1 · 1 point** — Define Yup rules for name and quantity using the exact syntax below. Keep the schema connected to AppForm.
- **EXAM.4.2 · 1 point** — Require a known category ID and allow an optional description of at most 300 characters.
- **EXAM.4.3 · 1 point** — Connect AppFormField for name, quantity and description and CategoryPicker for categoryId. Use a numeric keypad for quantity.
- **EXAM.4.4 · 1 point** — Bind the Available Switch to the Formik boolean in both directions without duplicate state.
- **EXAM.4.5 · 1 point** — Use the supplied submit control and error components. Block invalid saves, show field-specific feedback and call onSave once on valid input.

Use + Add for blank values. Checks → Test form with category supplies valid values including extra. Leave that category alone if the picker is unfinished. Success displays the callback payload on Inventory without updating records. Text field errors are built in. Show category errors separately. A Switch handler must not return a Formik validation result.

## 5 · Implement Inventory Updates (4 points)

`src/inventory.ts`

Suggested time · 16 minutes

- **EXAM.5.1 · 1 point** — Create a new record from valid values with a unique, stable ID when editId is absent.
- **EXAM.5.2 · 1 point** — Initialize all five edit fields from the record, including quantity as text. Keep the supplied blank defaults for new records.
- **EXAM.5.3 · 1 point** — Update only the matching ID immutably, preserving the ID and every unrelated record.
- **EXAM.5.4 · 1 point** — Return the next collection immediately. Trim the name, convert quantity to a number and preserve category ID, description and boolean.

Use Checks → Create sample and Apply sample to IT-041 to call save directly without the form. The header count and Checks readouts remain available without list rendering. Edit IT-041 opens the actual edit form. If fields are missing, assess initialValues directly. Full reload resets inventory.

## Verify and submit

Reserve the last 10 minutes for checks and submission. Run from the project root.

~~~sh
npx expo lint
npx tsc --noEmit
npx expo export --platform android
~~~

Commit and push your work to your personal GitHub repository. Submit its link through the course LMS. Verify that your completed code is present and the instructor can access it. Exclude dependencies, caches, exports and secrets.

