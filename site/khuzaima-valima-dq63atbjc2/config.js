/* =====================================================================
   WALIMA · Syed Khuzaima Saeed with Syeda Tayyaba
   Everything a guest reads on this invitation is in this file.
   Change only the text inside the quotes.
   ===================================================================== */
window.INVITATION = {
  slug: 'khuzaima-valima',
  event: 'Walima',

  couple: {
    one: 'Syed Khuzaima Saeed',
    two: 'Syeda Tayyaba',
    joiner: 'with',
    short: ['Khuzaima', 'Tayyaba'],
  },
  monogram: ['K', 'T'],

  // Date and time are Pakistan time, 24-hour.
  date: '2027-01-09',
  time: '21:30',
  endTime: '23:59',
  timeText: 'Dinner at 9:30 pm sharp',

  venue: {
    name: 'Grandeur',
    shortAddress: 'C-1, Block 15, Gulistan-e-Johar, Karachi',
    address: 'C-1, Block 15, Gulistan-e-Johar, Karachi',
    mapsUrl: 'https://maps.app.goo.gl/xeJF3u86YGGBNcBZ9',
    mapQuery: 'GRANDEUR, C-1, Block 15 Gulistan-e-Johar, Karachi',
  },

  // Opening: the ivory envelope with the gold K&T seal, as in the card photo.
  intro: { type: 'envelope', title: 'Walima', hint: 'Tap the seal to open', letterTitle: 'دعوتِ ولیمہ' },

  ornaments: { corner: 'roses', corners: ['tl', 'tr', 'bl', 'br'] },

  // The card, line by line, as printed.
  card: [
    { t: 'bismillah' },
    { t: 'divider', small: true },
    { t: 'verse', text: 'And We created you in pairs', ref: 'Surah An-Naba, 78:8' },
    { t: 'greeting' },
    { t: 'hosts', text: 'Mr. & Mrs. Syed Saeed Akhtar' },
    { t: 'phrase', text: 'request the pleasure of your company at the Walima reception celebrating the union of their beloved son' },
    { t: 'names' },
    { t: 'urdu', text: 'دعوتِ ولیمہ' },
    { t: 'divider', small: true },
    { t: 'date', style: 'line' },
    { t: 'venue', style: 'caps' },
    { t: 'rsvp' },
    { t: 'maps' },
  ],

  // R.S.V.P. as printed on the card. Guests can tap either number on the card to call.
  // form: false hides the "Kindly RSVP" reply form. Change it to true to show the form again.
  rsvp: {
    form: false,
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
    arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    translation: 'May Allah bless you, shower His blessings upon you, and unite you both in goodness.',
    message: 'Your presence and duas will make this celebration complete.',
    from: 'Mr. & Mrs. Syed Saeed Akhtar',
  },

  cardImage: 'card.jpg',
  cardSize: [1200, 1200],
  cardDownloadName: 'Khuzaima-Walima-Invitation.jpg',

  // Floating over the page: pink, red and ivory rose petals and gold sparkles.
  ambient: [
    { kind: 'petal', n: 12, colors: [['#f4bcc2', '#c4606f'], ['#fcf2de', '#cbad74'], ['#e8445f', '#a10f2c']] },
    { kind: 'sparkle', n: 10, colors: ['#f4d98c', '#fff6dc'] },
  ],

  // Optional music: put an mp3 in this folder and write its name, e.g. 'music.mp3'.
  music: { src: '' },
};
