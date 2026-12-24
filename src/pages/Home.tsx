import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const MEMBERSHIP_URL = 'https://tally.so/r/Z9JvZ0';

const focusAreas = [
  {
    number: '01',
    title: 'Stöd i vardagen',
    text: 'Vi vill bidra till en enklare och tryggare vardag för människor som lever med sällsynta diagnoser och deras närstående.',
  },
  {
    number: '02',
    title: 'Utbildning',
    text: 'Vi vill sprida kunskap och öka förståelsen för sällsynta diagnoser och de människor som berörs.',
  },
  {
    number: '03',
    title: 'Forskning',
    text: 'Vi vill uppmärksamma behovet av forskning och bidra till bättre förutsättningar för framtida utveckling.',
  },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="eyebrow eyebrow--light">Allas Drömmar</span>
          <h1>
            Ingen diagnos ska
            <br />
            <em>glömmas bort</em>
          </h1>
          <p className="hero__text">
            Vi arbetar för människor som lever med sällsynta diagnoser. Genom stöd,
            kunskap och engagemang vill vi bidra till bättre levnadsvillkor och fler
            möjligheter.
          </p>
          <div className="hero__actions">
            <a
              className="btn btn--gold"
              href={MEMBERSHIP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Bli medlem
            </a>
            <Link className="btn btn--outline-light" to="/om-oss">
              Om oss
            </Link>
          </div>
          <div className="hero__rule" />
        </div>
      </section>

      <section className="section mission">
        <div className="container mission__grid">
          <div>
            <span className="eyebrow">Vårt uppdrag</span>
            <p className="mission__lead" style={{ marginTop: 18 }}>
              Alla människor förtjänar möjligheten att leva ett liv med{' '}
              <strong>trygghet, delaktighet och framtidstro.</strong>
            </p>
          </div>
          <div className="mission__aside">
            <div className="gold-frame">
              <p>
                Vi vill bidra till ett samhälle där människor med sällsynta diagnoser
                får större möjligheter och där deras behov uppmärksammas.
              </p>
              <Link className="btn btn--navy" to="/om-oss">
                Läs mer om oss
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section focus">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Vårt fokus</span>
            <h2>Engagemang som får växa</h2>
            <p>
              Vi vill bidra till ett samhälle där människor med sällsynta diagnoser får
              större möjligheter och där deras behov uppmärksammas.
            </p>
          </div>
          <div className="focus__list">
            {focusAreas.map((area) => (
              <article className="focus__item" key={area.number}>
                <span className="focus__number">{area.number}</span>
                <div>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
