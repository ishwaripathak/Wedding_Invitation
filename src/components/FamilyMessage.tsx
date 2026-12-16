import {useLanguage} from '../i18n';
import {Ornament, Reveal} from './Shared';

export default function FamilyMessage() {
  const {t} = useLanguage();
  return <section id="message" className="family-message section-pad" aria-labelledby="family-message-title">
    <Reveal>
      <h2 id="family-message-title">{t('childrenMessageTitle')}</h2>
      <Ornament/>
      <div className="children-messages">
        <div><p>{t('childrenBrotherMessage')}</p><p className="children-signature">{t('childrenBrotherNames')}</p></div>
        <div><p>{t('childrenUncleMessage')}</p><p className="children-signature">{t('childrenUncleNames')}</p></div>
      </div>
    </Reveal>
  </section>;
}
