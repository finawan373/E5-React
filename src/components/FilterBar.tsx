// The filter buttons: All, Vegan, Gluten-free, Lactose-free.
//
// STEP 6: this component does not keep any state itself.
//   Its parent (App) tells it which filter is on, and gives it a function to call:
//     type FilterBarProps = { current: Filter; onPick: (f: Filter) => void };
//   Draw one <button type="button"> per option in FILTERS (from types.ts).
//   - onClick={() => onPick(option)}
//   - aria-pressed={option === current}   (style.css highlights the pressed one)
//   - key={option}

// STEP 6: remove the // from the next line.
// import { FILTERS, type Filter } from '../types';

export default function FilterBar() {
  return <div className="filters">{/* STEP 6: buttons here */}</div>;
}
