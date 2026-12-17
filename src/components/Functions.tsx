import {useLanguage, useWeddingData} from '../i18n';
import {Ornament, Reveal, GoldenSparkles} from './Shared';

export default function Functions() {
  const d = useWeddingData();
  const {t} = useLanguage();
  const days = [...new Set(d.events.map(event => event.day))];
  return <section id="celebrations" className="functions section-pad">
    <Reveal><p className="eyebrow gold">{t('eventsEyebrow')}</p><h2>{t('eventsTitle')}</h2><Ornament light/></Reveal>
    {days.map((day, index) => <div className="event-day" key={day}>
    {index > 0 && <hr className="event-day-divider"/>}
    <p className="eyebrow gold event-day-label">{d.events.find(event => event.day === day)?.date}</p>
    <div className="event-grid simple-events">
      {d.events.filter(event => event.day === day).map(event => <Reveal key={event.key} className="event-card">
        <h3>{event.name}</h3>
        <p className="eyebrow event-date">{event.date}</p>
        <p className="event-time">{event.time} <span>{d.dateParts.timezone}</span></p>
        {event.key === 'mameru' && <details className="mameru-family">
          <summary>{t('mameruFamilyHeading')}<GoldenSparkles/></summary>
          <ul>
            <li>{t('mameruGrandfather')}</li>
            <li>{t('mameruGrandmother')}</li>
            <li>{t('mameruUncle')}</li>
            <li>{t('mameruAunt')}</li>
            <li>{t('mameruAyushi')}</li>
            <li>{t('mameruChirag')}</li>
          </ul>
          <p>{t('mameruEntireFamily')}</p>
        </details>}
      </Reveal>)}
    </div>
        {day === '16' && <details className="mameru-family lunch-family">
          <summary>{t('lunchFamilyHeading')}<GoldenSparkles/></summary>
          <ul>
            <li>{t('lunchFamilyAunt')}</li>
            <li>{t('lunchFamilyUncle')}</li>
            <li>{t('lunchFamilyPandya')}</li>
            <li>{t('lunchFamilyJoshi')}</li>
          </ul>
        </details>}
    </div>)}
  </section>;
}
