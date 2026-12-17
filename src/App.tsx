import {useLanguage} from './i18n';
import LanguageSwitcher from './components/LanguageSwitcher';
import {MotionConfig} from 'framer-motion';
import Hero from './components/Hero';
import Invitation from './components/Invitation';
import DateReveal from './components/DateReveal';
import Functions from './components/Functions';
import Couple from './components/Couple';
import Instagram from './components/Instagram';
import Video from './components/Video';
import Countdown from './components/Countdown';
import ThingsToKnow from './components/ThingsToKnow';
import FamilyMessage from './components/FamilyMessage';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import SiteMotion from './components/SiteMotion';
export default function App(){const {t}=useLanguage();return <MotionConfig reducedMotion="user"><a className="skip-link" href="#invitation">{t('skip')}</a><main id="top"><Hero/><Invitation/><DateReveal/><Functions/><Couple/><Instagram/><Video/><Countdown/><ThingsToKnow/><FamilyMessage/></main><Footer/><MusicPlayer/><LanguageSwitcher/><SiteMotion/></MotionConfig>}
