import {useLanguage,useWeddingData} from '../i18n';
import { Ganesh, Ornament, Reveal, Lotus } from './Shared';
export default function Invitation() {
  const d=useWeddingData();const {t}=useLanguage();
  return <section id="invitation" className="invitation section-pad">
    <Lotus className="corner-lotus left"/><Lotus className="corner-lotus right"/>
    <Reveal>
      <Ganesh/><p className="sanskrit" lang="sa">॥ श्री गणेशाय नमः ॥</p>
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
        <summary>{t('heavenBlessings')}</summary>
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
        <summary>{t('yoursAffectionately')}</summary>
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
