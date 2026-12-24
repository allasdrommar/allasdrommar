import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const MEMBERSHIP_URL = 'https://tally.so/r/Z9JvZ0';

const links = [
  { to: '/', label: 'Hemsida' },
  { to: '/om-oss', label: 'Om oss' },
  { to: '/donation', label: 'Donation' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label="Allas Drömmar – till startsidan">
          <span className="logo__name">Allas Drömmar</span>
        </Link>

        <button
          type="button"
          className={`nav-toggle${open ? ' nav-toggle--open' : ''}`}
          aria-label={open ? 'Stäng menyn' : 'Öppna menyn'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={`nav${open ? ' nav--open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive ? 'nav__link nav__link--active' : 'nav__link'
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            className="btn btn--gold header__cta"
            href={MEMBERSHIP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Bli medlem
          </a>
        </nav>
      </div>
    </header>
  );
}
