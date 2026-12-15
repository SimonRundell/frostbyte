import { formatMoney } from '../data/gameData.js';
import Icon from './Icon.jsx';

/**
 * A purchasable catalogue item. Toggles between bought and not bought.
 * State is shown in text as well as colour.
 * @param {Object} props
 * @param {Object} props.item - Catalogue item ({ name, cost, blurb }).
 * @param {string} props.tag - Small label above the name (e.g. business functions).
 * @param {boolean} props.owned - Whether the team has bought it.
 * @param {boolean} props.affordable - Whether it fits the remaining budget.
 * @param {boolean} props.locked - Whether choices are locked in.
 * @param {Function} props.onToggle - Called when the card is clicked.
 * @returns {JSX.Element}
 */
export default function ItemCard({ item, tag, owned, affordable, locked, onToggle }) {
  let cls = 'item-card';
  if (owned) cls += ' item-card--owned';
  else if (!affordable) cls += ' item-card--unaffordable';

  let status = 'Select to buy';
  if (owned) status = locked ? 'Purchased' : 'Purchased (select to remove)';
  else if (!affordable) status = 'Over budget';
  else if (locked) status = 'Not purchased';

  return (
    <button className={cls} onClick={onToggle} disabled={locked || (!owned && !affordable)} aria-pressed={owned}>
      <span className="item-card__top">
        <span className="item-card__tag">{tag}</span>
        <span className="item-card__cost">{formatMoney(item.cost)}</span>
      </span>
      <span className="item-card__name">{item.name}</span>
      <span className="item-card__blurb">{item.blurb}</span>
      <span className="item-card__status">
        {owned && <Icon name="check" />}
        {!owned && !affordable && <Icon name="cross" />}
        {status}
      </span>
    </button>
  );
}
