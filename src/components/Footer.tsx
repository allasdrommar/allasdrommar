import { Link } from 'react-router-dom';

const email = 'allasdrommar@gmail.com';
const orgNumber = 'I process';

const links = [
  { to: '/', label: 'Hemsida' },
  { to: '/om-oss', label: 'Om oss' },
  { to: '/donation', label: 'Donation' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top" />
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="logo">
              <span className="logo__name">Allas Drömmar</span>
            </div>
            <p className="footer__desc">
              Vi arbetar för människor som lever med sällsynta diagnoser. Genom stöd,
              kunskap och engagemang vill vi bidra till bättre levnadsvillkor och fler
              möjligheter.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="footer__links">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <div className="footer__documents" aria-label="Dokument">
              <a href={`${import.meta.env.BASE_URL}integritetspolicy.pdf`} target="_blank" rel="noopener noreferrer">
                Integritetspolicy
              </a>
              <span aria-hidden="true">|</span>
              <a href={`${import.meta.env.BASE_URL}stadgar.pdf`} target="_blank" rel="noopener noreferrer">
                Stadgar
              </a>
            </div>
          </div>

          <div>
            <h4>Kontakt</h4>
            <ul className="footer__facts">
              <li>
                E-post: <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                Organisationsnummer: <span className="ph">{orgNumber}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <span>© 2026 Allas Drömmar. Alla rättigheter förbehållna.</span>
        </div>
      </div>
    </footer>
  );
}
