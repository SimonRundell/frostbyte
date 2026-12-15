import Icon from '../components/Icon.jsx';

/**
 * Client brief: meet FrostByte Adventures (slide 4).
 * @param {Object} props
 * @param {Function} props.next - Go to the next stage.
 * @returns {JSX.Element}
 */
export default function Brief({ next }) {
  return (
    <div>
      <h1>Meet FrostByte Adventures</h1>
      <p className="lead">An indoor winter sports and entertainment centre, and your new client.</p>

      <div className="stat-grid">
        <div className="stat">
          <div className="stat__value">80</div>
          <div className="stat__label">Staff</div>
        </div>
        <div className="stat">
          <div className="stat__value">1,000</div>
          <div className="stat__label">Customers per week</div>
        </div>
        <div className="stat stat--highlight">
          <div className="stat__value">£25,000</div>
          <div className="stat__label">Your IT budget</div>
        </div>
      </div>

      <div className="split">
        <section className="panel" aria-labelledby="brief-does">
          <h2 id="brief-does">What the business does</h2>
          <ul className="plain-list">
            <li>Online bookings</li>
            <li>Equipment hire</li>
            <li>Café</li>
            <li>Memberships</li>
            <li>Events</li>
          </ul>
        </section>
        <section className="panel panel--alert" aria-labelledby="brief-problem">
          <h2 id="brief-problem"><Icon name="alert" /> The problem</h2>
          <ul className="plain-list">
            <li>Outdated infrastructure</li>
            <li>Unreliable systems</li>
            <li>Security weaknesses</li>
          </ul>
          <p>
            The managing director has hired your consultancy to keep FrostByte operational, secure and profitable.
          </p>
        </section>
      </div>

      <div className="btn-row">
        <button className="btn btn--primary" onClick={next}>
          Assemble your consultancy <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
