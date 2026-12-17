import {useLanguage,useWeddingData} from '../i18n';
import { Ganesh, Ornament, Reveal, Lotus, GoldenSparkles } from './Shared';
import deities from '../assets/deities.png';
import bhurakhiyaDada from '../assets/bhurakhiya-dada.png';
export default function Invitation() {
  const d=useWeddingData();const {t}=useLanguage();
  return <section id="invitation" className="invitation section-pad">
    <Lotus className="corner-lotus left"/><Lotus className="corner-lotus right"/>
    <Reveal>
      <div className="invocation-verses">
        <p>{t('invocationWelcome')}</p>
        <div className="invocation-ganesh"><Ganesh/><p className="sanskrit" lang="sa">॥ श्री गणेशाय नमः ॥</p></div>
        <p>{t('invocationDeities')}</p>
      </div>
      <div className="family-deities">
        {([
          ['modheshwari', '80 24 72 85'],
          ['randalMaa', '312 24 169 85'],
          ['bhuriyaDada', '629 24 68 85'],
        ] as const).map(([name, crop]) => <figure key={name}>
          {name === 'bhuriyaDada' ? <img src={bhurakhiyaDada} alt={t(name)} className="deity-picture deity-photo"/> : <svg viewBox={crop} role="img" aria-label={t(name)} className="deity-picture">
            <defs><clipPath id={`deity-${name}`}><rect x={crop.split(' ')[0]} y={crop.split(' ')[1]} width={crop.split(' ')[2]} height={crop.split(' ')[3]}/></clipPath></defs>
            <image href={deities} width="791" height="112" clipPath={`url(#deity-${name})`}/>
          </svg>}
          <figcaption>{t(name)}</figcaption>
        </figure>)}
      </div>
      <p className="family-names">{t('invitationSalutation')}</p>
      <p className="invitation-copy invitation-prose">{d.invitation}</p>
      <p className="invitation-copy invitation-prose invitation-lineage">{t('groomLineage')}</p>
      <h2 className="couple-names invitation-person">{d.groom}</h2>
      <p className="invitation-copy invitation-prose invitation-bridge">{t('marriageBridge')}</p>
      <h2 className="couple-names invitation-person">{d.bride}</h2>
      <p className="invitation-copy invitation-prose invitation-lineage">{t('brideLineage')}</p>
      <p className="invitation-copy invitation-prose">{t('ceremonyInvitation')}</p>
      <p className="invitation-copy invitation-prose">{t('invitationClosing')}</p>
      <div className="family-dropdowns">
      <details className="heaven-blessings">
        <summary>{t('heavenBlessings')}<GoldenSparkles/></summary>
        <ul>
          <li>{t('familyMember1')}</li>
          <li>{t('familyMember2')}</li>
          <li>{t('familyMember3')}</li>
          <li>{t('familyMember4')}</li>
          <li>{t('familyMember5')}</li>
          <li>{t('familyMember6')}</li>
          <li>{t('familyMember7')}</li>
        </ul>
      </details>
      <details className="heaven-blessings affectionate-family">
        <summary>{t('yoursAffectionately')}<GoldenSparkles/></summary>
        <ul>
          <li className="family-elder">{t('familyMember8')}</li>
          <li>{t('familyMember9')}</li>
          <li>{t('familyMember10')}</li>
          <li>{t('familyMember11')}</li>
          <li>{t('familyMember12')}</li>
          <li>{t('familyMember13')}</li>
          <li>{t('familyMember14')}</li>
          <li>{t('familyMember15')}</li>
          <li>{t('familyMember16')}</li>
          <li>{t('familyMember17')}</li>
        </ul>
      </details>
      </div>
      <p className="family-greeting">{t('familyGreeting')}</p>
      <Ornament/>
    </Reveal>
  </section>;
}
