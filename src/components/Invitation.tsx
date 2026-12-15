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
        <ul lang="en">
          <li>Late Kashiben Dayashankar Dave</li>
          <li>Late Dayashankar Nagjibhai Dave</li>
          <li>Late Chandrikaben Gunvantrai Dave</li>
          <li>Late Gunvantrai Dayashankar Dave</li>
          <li>Late Hiralaxmi Dineshbhai Dave</li>
          <li>Late Dineshbhai Dayashankar Dave</li>
          <li>Late Alkaben Mukundray Dave</li>
        </ul>
      </details>
      <details className="heaven-blessings affectionate-family">
        <summary>{t('yoursAffectionately')}</summary>
        <ul lang="en">
          <li className="family-elder">Shri Mukundray Dayashankar Dave</li>
          <li>Smt. Smitaben Kapilbhai Dave</li>
          <li>Shri Kapilbhai Gunvantrai Dave</li>
          <li>Smt. Chandniben Girishbhai Dave</li>
          <li>Shri Girishbhai Mukundray Dave</li>
          <li>Smt. Aartiben Rupeshbhai Dave</li>
          <li>Shri Rupeshbhai Mukundray Dave</li>
          <li>Vivek Ashwin Kumar Dave</li>
          <li>Dhairya Girishbhai Dave</li>
          <li>Hardh Rupeshbhai Dave</li>
        </ul>
        <p className="family-greeting" lang="en">and the entire Dave family offer their Jai Shri Krishna...</p>
      </details>
      </div>
      <Ornament/>
    </Reveal>
  </section>;
}
