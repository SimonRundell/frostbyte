/**
 * Site footer with the course line and the CC BY-NC-SA 4.0 licence.
 * @returns {JSX.Element}
 */
export default function Footer() {
  const base = import.meta.env.BASE_URL;
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__licence">
          <a
            className="footer__cc-link"
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            target="_blank"
            rel="noreferrer license"
          >
            <img
              className="footer__cc"
              src={base + 'CC_BY_NC_SA.png'}
              alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence"
              width="88"
              height="31"
            />
          </a>
          <span>
            Released under{' '}
            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer license">
              CC BY-NC-SA 4.0
            </a>
            .
          </span>
        </div>
        <div className="footer__line">FROSTBYTE ADVENTURES / T LEVEL DIGITAL SUPPORT &amp; SECURITY</div>
      </div>
    </footer>
  );
}
