# Wedding invitation websites

Four invitations, one website. Each one is a digital version of its printed card.

| Page | Opening animation | Address after publishing |
|---|---|---|
| Khuzaima Nikah | The guest taps a lantern to light it | `/khuzaima-nikah/` |
| Khuzaima Barat | A curtain of jasmine and rose strings parts, then petals fall | `/khuzaima-barat/` |
| Khuzaima Walima | The ivory envelope opens at its gold seal | `/khuzaima-valima/` |
| Qanita Nikkah | The guest wipes a misty mirror to see the names | `/qanita-nikkah/` |

Every invitation has the card's own wording, a countdown, the venue on a map, Add to calendar, the printed card to save, and a share button. The Walima and Qanita's Nikkah also have an RSVP that opens WhatsApp with the reply already written.

## Look at it on your computer

Double-click `index.html` in this folder. It opens in your browser. Nothing to install.

## Change the words, date, time or venue

Each invitation folder has a `config.js`. Open it in Notepad or VS Code and change only the text inside the quotes. For example, the Barat card gives no time. When you know it, set:

```js
time: '20:00',          // 24-hour, Pakistan time
timeText: '8:00 pm',    // how it is written on the page
```

Colours are in each folder's `theme.css`. You should not need to touch the `shared` folder.

## Publish it (free)

**Netlify from GitHub (updates itself):** in Netlify choose *Add new site → Import an existing project → GitHub* and pick this repository. Leave the build command empty; the publish folder is already set in `netlify.toml`. After that, every change pushed to GitHub goes live within a minute.

**Netlify Drop:** go to app.netlify.com/drop and drag this whole `website` folder onto the page. You get an address like `https://something.netlify.app/`.

**Vercel:** install the Vercel command line tool, open a terminal in this folder and run `vercel`. Or upload the folder to GitHub and import it at vercel.com.

After publishing, the invitations are at your address followed by the page names above, for example `https://your-site.vercel.app/khuzaima-valima/`.

### One step after publishing: the WhatsApp preview picture

For the card picture to show when you paste a link in WhatsApp, open each of the four `index.html` files and change `YOUR-SITE.vercel.app` to your real address. Then publish again.

## Send personal links to guests

Open `/links/` on your published site (there is also a button on the main page):

1. Choose the invitation.
2. Type your guest list, one family per line. Add a number for seats: `Khan Family, 4`.
3. Press **Send on WhatsApp** next to each name.

Each family's invitation then opens with "Dear Khan Family", shows "This invitation is for 4 guests", and fills in their name when they RSVP.

You can also make a link by hand:
`https://your-site.vercel.app/khuzaima-valima/?to=Khan+Family&seats=4`

## Animation

After the opening, the card draws itself in: the gold frame traces around it, the corner ornaments draw and the roses bloom, and the names are written by hand, line by line. Gold lettering shimmers now and then. Each invitation has its own floating layer over the page:

| Page | Floating over the page |
|---|---|
| Khuzaima Barat | Red and white rose petals, silver sparkles |
| Khuzaima Nikah | Warm fireflies, a few white petals; the lanterns swing |
| Khuzaima Walima | Pink, red and ivory petals, gold sparkles |
| Qanita Nikkah | Rising gold dust, cream and sage petals |

Further down, each section animates in as the guest scrolls: the countdown numbers flip, a ring pulses on the venue on the map, and the printed card floats.

To have fewer petals, lower the `n` numbers under `ambient` in the invitation's `config.js`. To turn them off, write `ambient: [],`.

Phones set to reduce motion (an accessibility setting) get the invitation without animation.

## Music (optional)

Put an mp3 file in an invitation's folder and set `music: { src: 'music.mp3' }` in its `config.js`. A small music button appears, and the music starts when the guest opens the invitation.

## Privacy

The pages ask search engines not to list them (`robots.txt` and a `noindex` tag), so only people you send the link to will find them. The main page lists all four invitations. If some guests are invited to only one event, send them that event's link, not the main page.
