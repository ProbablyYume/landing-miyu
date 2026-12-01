import { useLanguage } from '../i18n/languageContext';
import '../styles/currentChallenge.css';

export default function CurrentChallenge() {
  const { t } = useLanguage();

  return (
    <section id="current-challenge" className="current-challenge-section">
      <h2 className="section-title">{t.currentChallenge.sectionTitle}</h2>
      <div className="current-challenge-container">
        <div className="current-challenge-text">
          <h2 className="challenge-title">{t.currentChallenge.title}</h2>
          <h3 className="challenge-subtitle">{t.currentChallenge.subtitle}</h3>
          <p className="challenge-description">{t.currentChallenge.description}</p>
          <div className="challenge-cta-row">
            <a
              href="https://twitch.tv/miyuvalkyrie"
              target="_blank"
              rel="noopener noreferrer"
              className="challenge-cta-button"
            >
              <svg
                className="twitch-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
              </svg>
              <span>{t.currentChallenge.ctaButton}</span>
            </a>
            <a
              href="https://www.youtube.com/@MiyuValkyrie"
              target="_blank"
              rel="noopener noreferrer"
              className="challenge-cta-icon-button"
              aria-label={t.a11y.youtube}
              title={t.a11y.youtube}
            >
              <svg
                className="youtube-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="current-challenge-video">
          <iframe
            src="https://www.youtube.com/embed/2hPudk9WFws?si=_dmKRDQh5Kjp99pk"
            title="Current Challenge"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="youtube-embed"
          />
        </div>
      </div>
      <div className="next-challenges-container">
        <h3 className="next-challenge-title">{t.currentChallenge.nextChallenge}</h3>
        <h3 className="next-challenge-title">{t.currentChallenge.nextNoHit}</h3>
      </div>
    </section>
  );
}
