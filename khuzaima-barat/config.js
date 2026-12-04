/* =====================================================================
   BARAT · Syed Khuzaima Saeed with Syeda Tayyaba
   Everything a guest reads on this invitation is in this file.
   Change only the text inside the quotes.
   ===================================================================== */
window.INVITATION = {
  slug: 'khuzaima-barat',
  event: 'Barat',

  couple: {
    one: 'Syed Khuzaima Saeed',
    two: 'Syeda Tayyaba',
    joiner: 'with',
    short: ['Khuzaima', 'Tayyaba'],
  },
  monogram: ['K', 'T'],

  // Date and time are Pakistan time. Write the time as 24-hour, e.g. '20:00' for 8 pm.
  // The printed card has no time for the Barat, so time is empty and the countdown counts days.
  // When you know the time, set time (and timeText, e.g. '8:00 pm').
  date: '2027-01-08',
  time: '',
  endTime: '',
  timeText: '',

  venue: {
    name: 'Sham-e-Mehran Banquet',
    address: '83-E Abul Hasan Isphahani Road, Block 4, Gulshan-e-Iqbal, Karachi',
    mapsUrl: 'https://maps.app.goo.gl/enqtJHeH6p2Q7hED9',
    mapQuery: 'Sham-e-Mehran Banquet, 83-E Abul Hasan Isphahani Rd, Block 4 Gulshan-e-Iqbal, Karachi',
  },

  // Opening: a curtain of jasmine and rose strings that parts, then a shower of petals.
  intro: { type: 'curtain', title: 'Barat', hint: 'Tap to open your invitation', petals: true },

  ornaments: { corner: 'scroll', corners: ['tl', 'tr', 'bl', 'br'] },

  // The card, line by line, as printed.
  card: [
    { t: 'monogram' },
    { t: 'greeting' },
    { t: 'hosts', text: 'Mr. and Mrs. Syed Saeed Akhtar' },
    { t: 'caps', text: 'Invite you to the', lined: true },
    { t: 'title', text: 'Barat' },
    { t: 'divider', small: true },
    { t: 'caps', text: 'Of their son', lined: true },
    { t: 'names' },
    { t: 'divider', small: true },
    { t: 'date', style: 'pill' },
    { t: 'divider', small: true },
    { t: 'venue', style: 'pin' },
    { t: 'divider', small: true },
    { t: 'maps' },
  ],

  // The printed Barat card has no RSVP, so none is shown here.
  rsvp: null,

  closing: {
    arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    translation: 'May Allah bless you, shower His blessings upon you, and unite you both in goodness.',
    message: 'Your presence and duas will make this day complete.',
    from: 'Mr. and Mrs. Syed Saeed Akhtar',
  },

  cardImage: 'card.jpg',
  cardSize: [1200, 1200],
  cardDownloadName: 'Khuzaima-Barat-Invitation.jpg',

  // Floating over the page: red and white rose petals and silver sparkles.
  ambient: [
    { kind: 'petal', n: 11, colors: [['#ef4d6a', '#9c0d2b'], ['#ffffff', '#e3dccb']] },
    { kind: 'sparkle', n: 16, colors: ['#ffffff', '#e6e9f2'] },
  ],

  // Optional music: put an mp3 in this folder and write its name, e.g. 'music.mp3'.
  music: { src: '' },
};
