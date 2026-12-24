import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const MEMBERSHIP_URL = 'https://tally.so/r/Z9JvZ0';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">Om oss</span>
          <h1>Om Allas Drömmar</h1>
          <p>Vi vill hjälpa människor med sällsynta sjukdomar genom holistisk vård.</p>
        </div>
      </section>

      <section className="section about-intro">
        <div className="container about-intro__grid">
          <div>
            <span className="eyebrow">Varför vi finns</span>
            <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 38px)', margin: '18px 0 0' }}>
              Ett behov som förtjänar att ses
            </h2>
          </div>
          <div className="about-intro__body">
            <p>
              Det finns 355 dokumenterade sällsynta diagnoser i Sverige. Många möter hinder i
              tillgången till stöd, kunskap och möjligheter.
            </p>
            <p>
              Allas Drömmar vill uppmärksamma dessa behov och arbeta för att förbättra
              förutsättningarna för människor som lever med sällsynta diagnoser.
            </p>
          </div>
        </div>
      </section>

      <section className="section story">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Vår historia</span>
            <h2>Från idé till handling</h2>
          </div>
          <div className="story__grid" style={{ marginTop: 40 }}>
            <article className="story__card">
              <span className="eyebrow">Vår bakgrund</span>
              <h3>Grundad av ungdomar</h3>
              <p>
                Allas Drömmar grundades 2026 av fyra gymnasieelever med en gemensam
                ambition: att göra konkret skillnad för människor som lever med sällsynta
                diagnoser. Med engagemang och samarbete vill vi bygga en långsiktig
                organisation som omsätter idéer i handling.
              </p>
            </article>
            <article className="story__card">
              <span className="eyebrow">Vårt arbetssätt</span>
              <h3>Steg för steg</h3>
              <p>
                Vi vill utveckla verksamheten steg för steg genom konkreta initiativ,
                samarbeten och ett nära fokus på de behov som finns. Vårt arbete ska
                präglas av ansvar, långsiktighet och respekt för dem vi finns till för.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section vision">
        <div className="container vision__inner">
          <div className="vision__ornament" />
          <span className="eyebrow eyebrow--light">Vision</span>
          <h2>En framtid med fler möjligheter</h2>
          <p>
            Vi tror att alla människor förtjänar möjligheten att forma sin egen framtid.
            Vi vill bidra till ett samhälle där sällsynta diagnoser inte begränsar
            människors drömmar.
          </p>
          <div className="hero__actions" style={{ justifyContent: 'center', marginTop: 36 }}>
            <a
              className="btn btn--gold"
              href={MEMBERSHIP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Bli medlem
            </a>
            <Link className="btn btn--outline-light" to="/donation">
              Stöd vårt arbete
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
