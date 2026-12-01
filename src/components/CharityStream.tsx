import { useLanguage } from '../i18n/languageContext';
import '../styles/charityStream.css';

const DONATION_URL = 'https://donate.tiltify.com/0ccf6849-16e4-46b6-b8a8-c0615a3d8a4c/amount';
const DIRECT_DONATION_URL = 'https://donate.tiltify.com/0ccf6849-16e4-46b6-b8a8-c0615a3d8a4c/express/amount';
const CROWD_CONTROL_URL = 'https://cctrl.cc/@MiyuValkyrie';
const TWITCH_URL = 'https://www.twitch.tv/miyuvalkyrie';
const YOUTUBE_URL = 'https://www.youtube.com/@MiyuValkyrie';

export default function CharityStream() {
  const { t } = useLanguage();
  const copy = t.charityStream;

  return (
    <section id="charity-stream" className="charity-stream-section">
      <h2 className="section-title charity-stream-title">{copy.sectionTitle}</h2>

      <div className="charity-stream-content">
        <div className="charity-foundation-row">
          <div className="charity-logo-panel">
            <img src="/medias/hftd-logo.png" alt="Hope For The Day" />
          </div>
          <article className="charity-panel charity-foundation-panel">
            <h3 className="charity-panel-title">{copy.foundationTitle}</h3>
            <p>{copy.foundationDescription}</p>
            <p className="charity-motto">
              <strong>{copy.motto}</strong>
              {copy.mottoMeaning && <span>{copy.mottoMeaning}</span>}
            </p>
            <p>{copy.foundationClosing}</p>
          </article>
        </div>

        <section className="charity-subsection" aria-labelledby="charity-areas-title">
          <h3 id="charity-areas-title" className="charity-subsection-title">{copy.areasTitle}</h3>
          <div className="charity-areas-grid">
            <article className="charity-panel charity-area-card">
              <h4 className="charity-panel-title">{copy.outreachTitle}</h4>
              <p>{copy.outreachDescription}</p>
            </article>
            <article className="charity-panel charity-area-card">
              <h4 className="charity-panel-title">{copy.educationTitle}</h4>
              <p>{copy.educationDescription}</p>
            </article>
            <article className="charity-panel charity-area-card">
              <h4 className="charity-panel-title">{copy.actionTitle}</h4>
              <p>{copy.actionDescription}</p>
            </article>
          </div>
        </section>

        <article className="charity-panel charity-prevention-panel">
          <h3 className="charity-panel-title">{copy.preventionTitle}</h3>
          <p>{copy.preventionDescription}</p>
          <ul className="charity-list">
            {copy.preventionPoints.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <p>{copy.preventionClosing}</p>
        </article>

        <section className="charity-subsection" aria-labelledby="charity-event-title">
          <div className="charity-panel charity-event-panel">
            <h3 id="charity-event-title" className="charity-panel-title">{copy.eventTitle}</h3>
            <p>{copy.eventDescription}</p>
            <dl className="charity-event-details">
              <div><dt>{copy.campaignPeriodLabel}</dt><dd>{copy.campaignPeriod}</dd></div>
              <div><dt>{copy.streamDateLabel}</dt><dd>{copy.streamDate}</dd></div>
              <div><dt>{copy.streamTimeLabel}</dt><dd>{copy.streamTime}</dd></div>
              <div><dt>{copy.streamGameLabel}</dt><dd>{copy.streamGame}</dd></div>
              <div><dt>{copy.goalLabel}</dt><dd>{copy.goal}</dd></div>
            </dl>
            <p>{copy.streamDescription}</p>
            <p>{copy.specialActivities}</p>
            <p className="charity-platforms-label">{copy.streamPlatformsLabel}</p>
            <div className="charity-button-row charity-platform-button-row">
              <a className="charity-button" href={TWITCH_URL} target="_blank" rel="noopener noreferrer">{copy.twitchButton}</a>
              <a className="charity-button" href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">{copy.youtubeButton}</a>
            </div>
          </div>
        </section>

        <article className="charity-panel charity-support-panel">
          <h3 className="charity-panel-title">{copy.supportTitle}</h3>
          <p>{copy.supportDescription}</p>
          <ul className="charity-list">
            {copy.supportWays.map((way) => <li key={way}>{way}</li>)}
          </ul>
          <div className="charity-button-row charity-support-button-row">
            <a className="charity-button charity-button-primary" href={DIRECT_DONATION_URL} target="_blank" rel="noopener noreferrer">{copy.donationButton}</a>
            <a className="charity-button" href={CROWD_CONTROL_URL} target="_blank" rel="noopener noreferrer">{copy.crowdControlButton}</a>
          </div>
        </article>

        <div className="charity-campaign-image-wrap">
          <a
            href={DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.imageAlt}
            className="charity-campaign-image-link"
          >
            <img src="/medias/hopefortheday.jpg" alt={copy.imageAlt} className="charity-campaign-image" />
          </a>
        </div>
      </div>
    </section>
  );
}
