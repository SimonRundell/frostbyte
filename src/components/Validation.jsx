import Icon from './Icon.jsx';

/**
 * Inline validation message listing what is still needed before the team
 * can continue. Renders nothing when the list is empty.
 * @param {Object} props
 * @param {string[]} props.missing - Plain-English descriptions of missing items.
 * @returns {JSX.Element|null}
 */
export default function Validation({ missing }) {
  if (!missing.length) return null;
  return (
    <p className="validation btn-row__spacer" role="status">
      <Icon name="alert" />
      <span>Still needed: {missing.join('; ')}.</span>
    </p>
  );
}
