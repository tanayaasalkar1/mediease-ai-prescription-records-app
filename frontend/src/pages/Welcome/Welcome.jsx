import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/mediease-logo.svg';
import './Welcome.css';

const SLIDE_MS = 3000; // time each card stays on screen

const icons = {
  // patient folder with a medical cross
  records: <path d="M3 6h6l2 3h10v11H3zM12 12v5M9.5 14.5h5" />,
  // prescription pad and pen
  write: <path d="M14 3H4v18h12v-5M7 8h5M7 12h4M20 6l-8 8v3h3l8-8z" />,
  // capsule
  medicine: <path d="M4.5 12.5l8-8a4.95 4.95 0 0 1 7 7l-8 8a4.95 4.95 0 0 1-7-7zM8.5 8.5l7 7" />,
  // phone with a message
  phone: <path d="M6 2h12v20H6zM9 8h6v5h-3l-3 2zM11 19h2" />,
};

const cards = [
  { who: 'For doctors', icon: 'records', title: 'Every record in one place', text: 'Add, find and update patients in seconds.' },
  { who: 'For doctors', icon: 'write', title: 'Write as you normally do', text: 'AI turns your prescription into a clear summary.' },
  { who: 'For patients', icon: 'medicine', title: 'Medicines made clear', text: 'A simple summary that is easy to follow.' },
  { who: 'For patients', icon: 'phone', title: 'Right there on WhatsApp', text: 'The prescription stays handy on your phone.' },
];

function Welcome() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % cards.length), SLIDE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <main className="me-welcome">
      <header className="me-brand">
        <img src={logo} alt="" />
        <span>MediEase</span>
      </header>

      <section className="me-intro">
        <h1>Welcome to MediEase</h1>
        <p>
          Write the prescription your way. Your patient gets a summary they can
          understand, sent on WhatsApp.
        </p>
        <button type="button" className="me-login" onClick={() => navigate('/login')}>
          Log in
        </button>
        <small>For doctors. Keep patient records and prescriptions in one place.</small>
      </section>

      <section
        className="me-slider"
        aria-label="How MediEase helps"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="me-window">
          <div className="me-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {cards.map((card, i) => (
              <article className="me-card" key={card.title} aria-hidden={i !== index}>
                <span className="me-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icons[card.icon]}
                  </svg>
                </span>
                <h2>{card.title}</h2>
                <p>{card.text}</p>
                <small>{card.who}</small>
              </article>
            ))}
          </div>
        </div>
        <div className="me-dots">
          {cards.map((card, i) => (
            <button
              type="button"
              key={card.title}
              aria-label={`Show card: ${card.title}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Welcome;