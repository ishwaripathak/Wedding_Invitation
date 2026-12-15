import {useLanguage,useWeddingData} from '../i18n';
import { Ganesh, Ornament, Reveal, Lotus } from './Shared';
export default function Invitation() {
  const d=useWeddingData();const {t}=useLanguage();
  return <section id="invitation" className="invitation section-pad">
    <Lotus className="corner-lotus left"/><Lotus className="corner-lotus right"/>
    <Reveal>
      <Ganesh/><p className="sanskrit" lang="sa">॥ श्री गणेशाय नमः ॥</p>
      <p className="eyebrow gold">{t('together')}</p>
      <p className="family-names">{t('hostFather')} <span>&</span> {t('hostMother')}</p>
      <p className="invitation-copy">{d.invitation}</p>
      <h2 className="couple-names invitation-person">{d.groom}</h2>
      <p className="script-word invitation-weds">{t('weds')}</p>
      <p className="family-names bride-parent-line">{t('brideParentLine')}</p>
      <h2 className="couple-names invitation-person">{d.bride}</h2>
      <Ornament/>
    </Reveal>
  </section>;
}
