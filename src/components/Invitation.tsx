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
      <Ornament/>
    </Reveal>
  </section>;
}
