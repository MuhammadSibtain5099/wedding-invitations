/* =====================================================================
   NIKKAH · Syeda Qanita Saeed with Syed Hassan Ali
   Everything a guest reads on this invitation is in this file.
   Change only the text inside the quotes.
   ===================================================================== */
window.INVITATION = {
  slug: 'qanita-nikkah',
  event: 'Nikkah',

  couple: {
    one: 'Syeda Qanita Saeed',
    two: 'Syed Hassan Ali',
    joiner: 'with',
    short: ['Qanita', 'Hassan'],
  },
  monogram: ['Q', 'H'],

  // Date and time are Pakistan time, 24-hour.
  date: '2027-01-09',
  time: '21:00',
  endTime: '23:30',
  timeText: 'Nikkah, 9.00 pm',

  venue: {
    name: 'Grandeur',
    shortAddress: 'C-1, Block 15, Gulistan-e-Johar, Karachi',
    address: 'C-1, Block 15, Gulistan-e-Johar, Karachi',
    mapsUrl: 'https://maps.app.goo.gl/xeJF3u86YGGBNcBZ9',
    mapQuery: 'GRANDEUR, C-1, Block 15 Gulistan-e-Johar, Karachi',
  },

  // Opening: a misted mirror (Aarsi Mushaf). The guest wipes it to see the couple's names.
  intro: { type: 'mirror', title: 'Nikkah', hint: 'Wipe the mirror with your finger', button: 'Or tap here to open' },

  ornaments: { corner: 'roses', corners: ['tl', 'tr', 'bl', 'br'], crown: 'cusp' },

  // The card, line by line, as printed.
  card: [
    { t: 'monogram' },
    { t: 'bismillah' },
    { t: 'divider', small: true },
    { t: 'greeting' },
    { t: 'lead', text: 'With the blessings of Almighty Allah and the duas of our elders' },
    { t: 'hosts', text: 'Mr. & Mrs. Syed Saeed Akhtar' },
    { t: 'phrase', text: 'solicit the honour of your gracious presence at the Nikkah of their beloved daughter' },
    { t: 'names' },
    { t: 'divider', small: true },
    { t: 'date', style: 'line' },
    { t: 'venue', style: 'caps' },
    { t: 'rsvp' },
    { t: 'maps' },
  ],

  // R.S.V.P. as printed on the card. Guests can reply on WhatsApp to either number.
  rsvp: {
    names: [
      ['Syed Farrukh Alam Zaidi', 'Syed Farhan Alam Zaidi'],
      ['Muhammad Sibtain Abbas', 'Syed Ashbal Saeed'],
    ],
    contacts: [
      { phone: '0337-0303037' },
      { phone: '0309-9360774' },
    ],
  },

  closing: {
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation: 'And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.',
    ref: 'Surah Ar-Rum, 30:21',
    message: 'Your presence and duas will make this blessed occasion complete.',
    from: 'Mr. & Mrs. Syed Saeed Akhtar',
  },

  cardImage: 'card.jpg',
  cardSize: [1200, 1200],
  cardDownloadName: 'Qanita-Nikkah-Invitation.jpg',

  // Floating over the page: gold dust rising and a few cream and sage petals.
  ambient: [
    { kind: 'mote', n: 22, colors: ['#f1d58a', '#ffe9b0'] },
    { kind: 'petal', n: 6, colors: [['#fcf4e0', '#cdb07a'], ['#d7e2c6', '#8ea377']] },
  ],

  // Optional music: put an mp3 in this folder and write its name, e.g. 'music.mp3'.
  music: { src: '' },
};
