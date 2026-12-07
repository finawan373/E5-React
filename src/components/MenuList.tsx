// The list of cards.
//
// STEP 4: take  { items }: { items: Item[] }  as props and return
//   <ul className="cards"> with one <MenuItem item={...} /> per item, using items.map(...).
//   Try it first WITHOUT a key and look at the Console. Then add key={item.id}.
//
//   If items is empty, return <p>Nothing on the menu matches.</p> instead.

import MenuItem from './MenuItem';

export default function MenuList() {
  return (
    <ul className="cards">
      <MenuItem />
    </ul>
  );
}
