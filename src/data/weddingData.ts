import familyCelebrationOne from '../assets/photos/family-celebration-1.jpg';
import couplePhoto from '../assets/photos/sagar-ishwari.jpg';
import familyCelebrationTwo from '../assets/photos/family-celebration-2.jpg';

export const weddingData = {
  bride: 'Ishwari', brideFull: 'Ishwari Pathak', groom: 'Sagar', groomFull: 'Sagar Dave',
  date: '2027-01-16T12:15:00+05:30', dateLabel: '16 January 2027',
  dateParts: { day: '16', month: 'January', year: '2027', weekday: 'Saturday', time: '12:15 PM', timezone: 'IST' },
  calendar: { start: '20270116T064500Z', uid: 'sagar-ishwari-20270116@wedding' },
  engagementNote: 'The celebrations begin with Mandap Muhurat on Friday, 15 January at 9:00 AM IST.',
  invitation: "With great joy, by the boundless grace of our merciful family deity Shri Randal Ma and the blessings of our elders, beneath auspicious green festoons, our hearts overflow with joy as we celebrate this beautiful occasion in our home.",
  families: {"groom": "Parents of Sagar Dave", "bride": "Parents of Ishwari Pathak"},
  venue: {
    name: 'Agrasen Foundation',
    nameGujarati: 'અગ્રસેન ફાઉન્ડેશન',
    address: 'Near, Club O7 Rd, Shela, Ahmedabad, Gujarat 380057',
    mapUrl: 'https://maps.app.goo.gl/Yr4jwwB1i5K1dKyf6',
  },
  contact: { name: 'The wedding families', phone: '8240418620', email: '' },
  hashtag: '#SagarWedsIshwari', instagramUrl: 'https://www.instagram.com/',
  filmUrl: './film/sagar-ishwari-wedding.mp4', filmPoster: './film/sagar-ishwari-poster.jpg',
  youtubeId: '', driveVideoId: '18rxx6v4ONfL0b_Ac_XVSo9lwvGoriH-F', templeArtwork: './temple.png', musicUrl: '',
  photos: [
    { src: couplePhoto, alt: 'Sagar and Ishwari smiling at each other', caption: 'The little moments, the forever kind of love.' },
    { src: familyCelebrationOne, alt: 'Sagar and Ishwari seated with family in front of pink drapes', caption: 'Two hearts, surrounded by love.' },
    { src: familyCelebrationTwo, alt: 'Sagar and Ishwari celebrating with family in green, maroon and gold outfits', caption: 'Two families. One beautiful beginning.' },
  ],
  story: "As parents, our hearts are filled with joy as Sagar and Ishwari begin a new chapter together. With the blessings of our elders and the love of family and friends, we look forward to celebrating their union with you.",
  events: [
  {
    "key": "ganesh",
    "name": "Mandap Muhurat",
    "subtitle": "An auspicious beginning",
    "date": "15 January 2027",
    "day": "15",
    "time": "9:00 AM",
    "startISO": "2027-01-15T09:00:00+05:30",
    "description": "An auspicious beginning",
    "icon": "sun",
    "dress": "traditionalDress"
  },
  {
    "key": "lunch",
    "name": "Lunch",
    "subtitle": "Bhojan Samarambh",
    "date": "15 January 2027",
    "day": "15",
    "time": "12:00 PM",
    "startISO": "2027-01-15T12:00:00+05:30",
    "description": "Bhojan Samarambh",
    "icon": "sun",
    "dress": "traditionalDress"
  },
  {
    "key": "mameru",
    "name": "Mameru",
    "subtitle": "Blessings from the maternal family",
    "date": "15 January 2027",
    "day": "15",
    "time": "3:00 PM",
    "startISO": "2027-01-15T15:00:00+05:30",
    "description": "Blessings from the maternal family",
    "icon": "heart",
    "dress": "traditionalDress"
  },
  {
    "key": "haldi",
    "name": "Haldi Ceremony",
    "subtitle": "A little sunshine, a lot of love",
    "date": "15 January 2027",
    "day": "15",
    "time": "5:00 PM",
    "startISO": "2027-01-15T17:00:00+05:30",
    "description": "A little sunshine, a lot of love",
    "icon": "flower",
    "dress": "haldiDress"
  },
  {
    "key": "sangeet",
    "name": "Sangeet Sandhya",
    "subtitle": "An evening to remember",
    "date": "15 January 2027",
    "day": "15",
    "time": "7:30 PM",
    "startISO": "2027-01-15T19:30:00+05:30",
    "description": "An evening to remember",
    "icon": "music",
    "dress": "festiveDress"
  },
  {
    "key": "procession",
    "name": "Wedding Procession",
    "subtitle": "Jaan Prasthan",
    "date": "16 January 2027",
    "day": "16",
    "time": "9:00 AM",
    "startISO": "2027-01-16T09:00:00+05:30",
    "description": "Jaan Prasthan",
    "icon": "sun",
    "dress": "weddingDress"
  },
  {
    "key": "wedding",
    "name": "The Wedding",
    "subtitle": "Hasta Melap",
    "date": "16 January 2027",
    "day": "16",
    "time": "12:15 PM",
    "startISO": "2027-01-16T12:15:00+05:30",
    "description": "Hasta Melap",
    "icon": "heart",
    "dress": "weddingDress"
  },
  {
    "key": "buffet",
    "name": "Lunch",
    "subtitle": "Swaruchi Bhojan",
    "date": "16 January 2027",
    "day": "16",
    "time": "12:30 PM",
    "startISO": "2027-01-16T12:30:00+05:30",
    "description": "Swaruchi Bhojan",
    "icon": "sun",
    "dress": "weddingDress"
  }
] as const,
};
