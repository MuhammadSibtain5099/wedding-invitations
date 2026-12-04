/* =====================================================================
   NIKAH · Syed Khuzaima Saeed with Syeda Tayyaba
   Everything a guest reads on this invitation is in this file.
   Change only the text inside the quotes.
   ===================================================================== */
window.INVITATION = {
  slug: 'khuzaima-nikah',
  event: 'Nikah',

  couple: {
    one: 'Syed Khuzaima Saeed',
    two: 'Syeda Tayyaba',
    joiner: 'with',
    short: ['Khuzaima', 'Tayyaba'],
  },
  monogram: ['K', 'T'],

  // Date and time are Pakistan time, 24-hour.
  // The card says "After Isha prayer". Isha in Karachi on 6 January is around 7:20 pm,
  // so the countdown and the calendar use 7:30 pm. The card text stays "After Isha prayer".
  date: '2027-01-06',
  time: '19:30',
  endTime: '21:00',
  timeText: 'After Isha prayer',

  venue: {
    name: 'Jamia Masjid Quba',
    nameLocal: 'مسجد قباء',
    address: 'Gulshan-e-Hadeed Phase 1, Bin Qasim Town, Karachi',
    mapsUrl: 'https://maps.app.goo.gl/bWmYsUkjaUgoTyqA8',
    mapQuery: 'Jamia Masjid Quba, Gulshan-e-Hadeed Phase 1, Bin Qasim Town, Karachi',
  },

  // Opening: a night sky after Isha. The guest taps the lantern and its light opens the invitation.
  intro: { type: 'lantern', title: 'Nikah', hint: 'Tap the lantern to open' },

  ornaments: {
    crown: 'archTop',
    outside: [
      { kind: 'lantern', pos: 'lantern-l' },
      { kind: 'lantern', pos: 'lantern-r' },
      { kind: 'roses', pos: 'roses-bl' },
      { kind: 'roses', pos: 'roses-br' },
    ],
  },

  // The card, line by line, as printed.
  card: [
    { t: 'bismillah' },
    { t: 'divider', small: true },
    { t: 'arabic', text: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ' },
    { t: 'divider', small: true },
    { t: 'greeting' },
    { t: 'hosts', pre: 'Mr. & Mrs.', text: 'Syed Saeed Akhtar' },
    { t: 'caps', text: 'Invite you to the Nikah of their beloved son' },
    { t: 'names' },
    { t: 'date', style: 'split' },
    { t: 'venue', style: 'labelled', label: 'Nikah venue' },
    { t: 'maps', label: 'Open location in Google Maps' },
  ],

  // The printed Nikah card has no RSVP, so none is shown here.
  rsvp: null,

  closing: {
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation: 'And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.',
    ref: 'Surah Ar-Rum, 30:21',
    message: 'Your presence and duas will make this blessed occasion complete.',
    from: 'Mr. & Mrs. Syed Saeed Akhtar',
  },

  cardImage: 'card.jpg',
  cardSize: [1200, 1600],
  cardDownloadName: 'Khuzaima-Nikah-Invitation.jpg',

  // Floating over the page: warm fireflies, like the lanterns' glow, and a few white rose petals.
  ambient: [
    { kind: 'firefly', n: 14, colors: ['#ffcf5c', '#ffe08a'] },
    { kind: 'petal', n: 5, colors: [['#fffdf6', '#e2d6b6']] },
  ],

  // Music: a voices-only nasheed, no instruments. It starts softly when the guest lights the lantern.
  // Its license (Creative Commons BY 3.0) asks for the credit below; it is shown at the foot of the page.
  music: {
    src: 'music.mp3',
    volume: 0.5,
    credit: {
      text: 'Nasheed: “Alhamdulillah” by Jawad Syed (SyedsLife), CC BY 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Jawad_Syed_-_Alhamdulilah_(Vocal_Only_Nasheed).flac',
    },
  },
};
