# Wedding invitation websites

Four invitations, one website. Each one is a digital version of its printed card.

Everything that is published is in the `site` folder. Each invitation is in its own folder there, and the folder name ends in a random code. That folder name is the invitation's address, so a guest who has one invitation's link cannot find the others. The site's front page and any wrong address show only "Please open the invitation link that was sent to you".

| Invitation | Opening animation | Folder in `site` (and its address) |
|---|---|---|
| Khuzaima Nikah | The guest taps a lantern to light it | `khuzaima-nikah-6aiwkpfozn` |
| Khuzaima Barat | A curtain of jasmine and rose strings parts, then petals fall | `khuzaima-barat-dsj3ac5lsd` |
| Khuzaima Walima | The ivory envelope opens at its gold seal | `khuzaima-valima-dq63atbjc2` |
| Qanita Nikkah | The guest wipes a misty mirror to see the names | `qanita-nikkah-mqjy5m4pyo` |
| Family page: all four, and the guest-link maker | | `family-zk3hswbnyc` |

**Keep the family page's address to the family.** Send guests only the link of their own invitation.

Every invitation has the card's own wording, a countdown, the venue on a map, Add to calendar, the printed card to save, and a share button. Qanita's Nikkah also has an RSVP form that opens WhatsApp with the reply already written. The Walima shows only the R.S.V.P names and numbers printed on the card; its form is turned off with `form: false` in its `config.js`.

## Look at it on your computer

Open the `site` folder, then `family-zk3hswbnyc`, and double-click `index.html`. It opens the family page in your browser, with all four invitations. Nothing to install.

## Change the words, date, time or venue

Each invitation's folder in `site` has a `config.js`. Open it in Notepad or VS Code and change only the text inside the quotes. For example, the Barat card gives no time. When you know it, set:

```js
time: '20:00',          // 24-hour, Pakistan time
timeText: '8:00 pm',    // how it is written on the page
```

Colours are in each folder's `theme.css`. You should not need to touch the `shared` folder.

## Publish it (free)

**Netlify from GitHub (updates itself):** in Netlify choose *Add new site → Import an existing project → GitHub* and pick this repository. Leave the build command empty; `netlify.toml` already tells Netlify to publish only the `site` folder. After that, every change pushed to GitHub goes live within a minute.

**Netlify Drop:** go to app.netlify.com/drop and drag the `site` folder onto the page. You get an address like `https://something.netlify.app/`.

**Vercel:** import this repository at vercel.com. `vercel.json` already tells Vercel to publish the `site` folder.

After publishing, each invitation is at your address followed by its folder name, for example `https://your-site.netlify.app/khuzaima-valima-dq63atbjc2/`. The family page is at `https://your-site.netlify.app/family-zk3hswbnyc/`.

### One step after publishing: the WhatsApp preview picture

For the card picture to show when you paste a link in WhatsApp, open each of the four invitations' `index.html` files and change `YOUR-SITE.netlify.app` to your real address. Then publish again.

## Send personal links to guests

Open the family page on your published site and press **Make personal links for guests**:

1. Choose the invitation.
2. Type your guest list, one family per line. Add a number for seats: `Khan Family, 4`.
3. Press **Send on WhatsApp** next to each name.

Each family's invitation then opens with "Dear Khan Family", shows "This invitation is for 4 guests", and fills in their name when they RSVP.

You can also make a link by hand:
`https://your-site.netlify.app/khuzaima-valima-dq63atbjc2/?to=Khan+Family&seats=4`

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

- Each invitation's address ends in a random code, and nothing on the site links from one invitation to another, so a guest can see only the invitation whose link they were sent. Going back, or removing the end of the address, shows only "Please open the invitation link that was sent to you".
- The family page lists all four invitations. Keep its address to the family.
- Search engines are asked not to list any page (`robots.txt`, a `noindex` tag and a header in `netlify.toml`).
- Keep this GitHub repository **private**: its folder names are the secret addresses, and `config.js` has the family's phone numbers.
- A guest can still forward their own link to someone else; no website can prevent that.
- If an address ever leaks, rename that invitation's folder with a new code, update the family page and the guest-link maker (`family-…/links/index.html`) to match, and publish again. The old address then stops working.
