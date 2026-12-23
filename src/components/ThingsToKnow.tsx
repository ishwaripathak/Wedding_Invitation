import {useLanguage,useWeddingData} from '../i18n';
import {MapPin,Phone,CalendarPlus,ArrowUpRight} from 'lucide-react';
import {weddingData as calendarData} from '../data/weddingData';
import {Reveal} from './Shared';
const calendarText = (value: string) => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
export function downloadCalendar(){
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sagar and Ishwari//Wedding//EN','CALSCALE:GREGORIAN'];
  for(const event of calendarData.events){
    const start=new Date(event.startISO).toISOString().replace(/[-:]/g,'').replace('.000','');
    lines.push('BEGIN:VEVENT',`UID:${event.key}-${calendarData.calendar.uid}`,'DTSTAMP:20261215T000000Z',`DTSTART:${start}`,`SUMMARY:${calendarText(`${calendarData.groom} & ${calendarData.bride} - ${event.name}`)}`,`DESCRIPTION:${calendarText(`${event.date} at ${event.time} IST. ${event.subtitle}.`)}`,'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const text=lines.map(line=>line.match(/.{1,70}/gu)?.join('\r\n ')??'').join('\r\n')+'\r\n';
  const url=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='sagar-ishwari-wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function ThingsToKnow(){const d=useWeddingData();const {t,language}=useLanguage();return <section id="know" className="know-section section-pad"><Reveal><p className="eyebrow gold">{t('detailsEyebrow')}</p><h2>{t('detailsTitle')}</h2></Reveal><div className="know-grid"><Reveal className="know-card"><MapPin strokeWidth={1} size={25}/><h3>{t('venue')}</h3><p>{d.venue.name}<br/>{language==='en'&&<><span lang="gu">{d.venue.nameGujarati}</span><br/></>}{d.venue.address}</p>{d.venue.mapUrl&&<a className="text-link" href={d.venue.mapUrl} target="_blank" rel="noreferrer">{t('directions')} <ArrowUpRight size={14}/></a>}</Reveal><Reveal className="know-card"><Phone strokeWidth={1} size={25}/><h3>{t('helping')}</h3><p>{t('contactIntro')}</p>{d.contact.phone?<a className="text-link" href={`tel:${d.contact.phone}`}>{t('call')} {d.contact.phone} <ArrowUpRight size={14}/></a>:<span className="detail-pending">{t('contactSoon')}</span>}</Reveal><Reveal className="know-card"><CalendarPlus strokeWidth={1} size={25}/><h3>{t('keepDate')}</h3><p>{t('calendarIntro')}</p><button className="text-link" onClick={()=>downloadCalendar()}>{t('calendarAdd')} <ArrowUpRight size={14}/></button></Reveal></div></section>}
