// One card on the menu.
//
// STEP 3: show one item.
//   - Add a props type, e.g.  type MenuItemProps = { item: Item };
//     and take  { item }: MenuItemProps  as the parameter.
//   - Put the item's name in the <h3> and formatPrice(item.price) in the price <p>.
//   - When there is no price, give the price <p> the extra class "is-ask"
//     (className={item.price === null ? 'card__price is-ask' : 'card__price'}).
//
// STEP 5: under the price, one <span className="badge"> per diet
//   (item.diets.map(...), with dietLabel(diet) as the text and the diet as the key).
//   Nothing at all when the item has no diets.

// STEP 3: remove the // from these two lines.
// import type { Item } from '../types';
// import { formatPrice, dietLabel } from '../format';

export default function MenuItem() {
  return (
    <li className="card">
      <div className="card__text">
        <h3 className="card__name">Name here</h3>
        <p className="card__price">Price here</p>
      </div>
    </li>
  );
}
