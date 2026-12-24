import { useEffect } from 'react';

const steps = [
  {
    label: 'Steg 01',
    title: 'Ge ett bidrag',
    text: 'Varje bidrag, stort som litet, gör skillnad för vårt arbete.',
  },
  {
    label: 'Steg 02',
    title: 'Stöd initiativen',
    text: 'Ditt bidrag bidrar till stöd, kunskap och uppmärksamhet kring sällsynta diagnoser.',
  },
  {
    label: 'Steg 03',
    title: 'Bli en del av förändringen',
    text: 'Tillsammans kan vi skapa en bättre vardag och en ljusare framtid.',
  },
];

export default function Donation() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">Donation</span>
          <h1>Donation</h1>
          <p>
            Vårt arbete bygger på engagemang och viljan att göra skillnad. Genom
            ekonomiska bidrag kan fler initiativ bli möjliga och vårt arbete utvecklas
            över tid.
          </p>
        </div>
      </section>

      <section className="section donate-panel">
        <div className="container">
          <div className="donate-panel__card">
            <span className="eyebrow eyebrow--light">Stöd oss</span>
            <h2>Varje bidrag gör skillnad</h2>
            <p>
              Ditt stöd hjälper oss att arbeta vidare mot vårt mål: en bättre vardag och
              en ljusare framtid för människor som lever med sällsynta diagnoser.
            </p>
            <span className="donation-status">I process</span>
          </div>
        </div>
      </section>

      <section className="section donate-steps">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Så fungerar det</span>
            <h2>Tre steg att bidra</h2>
          </div>
          <div className="donate-steps__grid">
            {steps.map((step) => (
              <div className="donate-steps__item" key={step.label}>
                <span>{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
