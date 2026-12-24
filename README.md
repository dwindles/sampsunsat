# SampsunSat

(Said "Sampson-sat", spelled with a "sun".)

A glassy TV app for free, ad-supported TV: Pluto TV's ~445 channels with a real program
guide, plus ~200 bonus channels (Tubi, Samsung TV Plus, Roku, Xumo, network news feeds),
search, favorites, nostalgia lists, show reminders, multiview, watch parties with friends,
a phone remote and a Discord status. It updates itself.

This folder is the working copy. The older RetroSat app in `..\nick-cable` is separate
and can stay open at the same time. Double-click `run-dev.bat` to open SampsunSat
straight from the source files, and close and reopen it to see changes.

## Download

**[Use it in your browser](https://dwindles.github.io/sampsunsat/)**: the old tapes and about 145 bonus
channels, nothing to install. The Windows app adds Pluto TV's ~480 channels, the phone remote, your own
channels and the Discord status.

**[Get the latest SampsunSat for Windows](https://github.com/dwindles/sampsunsat/releases/latest)**: download
the `windows-portable.zip`, unzip it anywhere and run `SampsunSat.exe`. No installer. If Windows says
"unrecognized app": More info › Run anyway. After that it updates itself.

New in 2.3.0: old taped cable on channels 900 to 909, from the Internet Archive's VHS Vault.

## Keys

| Key | Does |
| --- | --- |
| `↑` / `↓` | channel up / down |
| `0-9` | tune by number (`Enter` to go now) |
| `G` | guide: `↑` `↓` browse, `←` `→` time, `PgUp`/`PgDn` page, `T` next list, `Enter` watch, `Esc` exit |
| `N` (guide) | remind me when the highlighted show starts |
| `H` / `Shift+H` (guide) | hide the channel / its whole category (Settings › channels brings them back) |
| `/` or `S` | search shows, episodes, channels, numbers and descriptions |
| `Shift+F` | favorite / unfavorite the channel (the highlighted one in the guide) |
| `P` | watch party panel |
| `,` | settings (Discord status, glass noise, phone remote) |
| `I` / `Enter` | info banner |
| `R` / `Backspace` | recall (last channel) |
| `←` / `→`, `M` | volume, mute |
| `F` / `F11` | full screen |
| `C` | captions |
| `Z` | sleep timer: off in 30, 60, 90 or 120 minutes |
| `V` | multiview: 2 channels, `V` again for 4. Arrows pick a tile, `Enter` hears it, `PgUp`/`PgDn` or numbers change it, `Esc` back to one |
| `O` | mini player: a small always-on-top picture in the corner (double-click or `Esc` for full size) |

Guide lists (`T`): all the channels, your faves, recently watched, starting soon (the next
half hour, highlighting the show that's about to start), the nostalgia lists, bonus
channels, then each category. Settings › channels can put favorites at the top.

Reminders: a card pops up when the show starts (and a Windows notification if the app is
in the background), or with "switch to the show by itself" the TV just changes.

Watch party: one person starts a party and shares the 8-character code; everyone who
joins follows the host's channel, with chat and reactions. Messages go through the free
ntfy.sh relay, encrypted with a key made from the code, and aren't stored there. Anyone
can start a vote on 2 or 3 channel numbers; after 40 seconds the host switches to the
winner. When the host is on one of their own channels, guests get an "add it" button.

Discord status (desktop app only, Discord app ID `1562707630588297376`): under Discord's
own "Watching SampsunSat" line, the show title, then the episode and channel
("“Pizza Delivery” · S1 E5 · 100 Nickelodeon"), the show poster, time left and watch
party size. Your name isn't in it, since Discord already shows it. Settings (`,`) can
turn it off, share less ("just the channel", "keep it vague") or use your own words with
`{show}` `{channel}` `{number}` `{episode}`. Upload the app logo as a Rich Presence art
asset named `logo` on the Discord developer portal for the small icon. `discord-rpc.js`
talks to Discord's local pipe directly, no packages needed.

Phone remote: Settings › phone remote › "control the tv from my phone" shows a QR code.
Scan it with a phone on the same Wi-Fi to get a remote page with what's on, channel and
volume buttons (hold to repeat), a number pad, guide arrows, recall, info and your
favorites. Windows asks once whether to allow SampsunSat on private networks; say yes.
The link has a random key, stays the same between launches so a bookmark keeps working,
and "new link" replaces it. Off by default; the remote server only starts when switched on.

Bonus channels (4-digit numbers from 1000, "bonus channels" in the guide): US streams from
the iptv-org list that are served by the platforms' and networks' own servers, never
bootleg restream hosts. The server rechecks them once a day and keeps only the ones that
play. Disney has no free channels anywhere, so there's no Disney built in.

My channels (Settings › my channels): paste a stream link (`.m3u8`) or a whole IPTV
playlist link (`.m3u`), like in VLC, with an optional name. They join the guide from 2000
up under "my channels". Playlists can carry a referrer or user agent per channel
(`#EXTVLCOPT:http-referrer=`, `http-user-agent=`, or Kodi's `url|User-Agent=…`) and the
relay passes it along. Playlists are read again at every launch, since their links often
expire. Saved in `mine.json` in the app's cache folder, on this computer only. In a watch
party, guests following the host automatically get the host's own channel added and tuned
(no button) when the host is on it; guests who've turned following off are left alone.

Shared channels (universal): the author (the one build signed in to GitHub, via `gh`) can
turn on Settings › my channels › "share my channels with everyone". That publishes their
custom channels to `shared.m3u` in the repo, and every copy pulls it on start and every
6 hours into a "shared channels ;3" guide list — so a channel the author adds shows up for
everyone. Only the author's build can publish; the rest just read. Anyone can hide the
list (Shift+H on the category). Friends' builds have no `gh`, so they can't publish.

Watch party traffic: ntfy.sh allows each person (IP) 250 messages a day. A channel change
is one message from the host (people following don't send any), chat and reactions are
one each, and a "still here" goes out only after 4 quiet minutes. If the relay drops,
everyone reconnects by themselves and catches back up to the host's channel.

Watch party traffic: ntfy.sh allows each person (IP) 250 messages a day. A channel change
is one message from the host (people following don't send any), chat and reactions are
one each, and a "still here" goes out only after 4 quiet minutes. If the relay drops,
everyone reconnects by themselves and catches back up to the host's channel.

Old tapes (900s): home recordings of cable (commercial breaks, promos, idents) from the Internet
Archive's VHS Vault, https://archive.org/details/vhsvault. Each channel loops its tapes on a clock
and plays them straight from archive.org; `B` rewinds the current tape. `node tools/make-tapes.js`
rebuilds the list (tapes.json).

## Dev tools

Only when running from source, never in packaged builds:

- **Ctrl+Shift+E**: element picker. Hover to see what something is, click to copy a
  description of it (name, selector, text, size, font, colors) to paste into a request.
- **F12** or **Ctrl+Shift+I**: Chrome DevTools. `__cameo('pigeon')` (or `'rabbit'`,
  `'paws'`) in the console summons one of the critters that otherwise wander by every
  6 to 14 minutes.

## Build

Needs Node.js 18+.

```
npm install
npm start                      # run the desktop app from source
npm run release                # build dist\<version>\: the portable zip, app-<version>.asar, latest.json
npm run release -- --publish   # the same, then post it as a GitHub release (needs gh, signed in)
npm run site -- --publish      # rebuild the browser version and put it on GitHub Pages
npm run icon                   # regenerate the icons from build\logo-source.webp
```

Friends get the zip from `dist\<version>\`: they unzip it anywhere and double-click
`SampsunSat.exe`; there's no installer. Windows SmartScreen may say "unrecognized app" the
first time, since the exe isn't signed: More info › Run anyway.

Updates: copies from 2.2.0 on check the GitHub releases of `updateRepo` in package.json
(now `dwindles/sampsunsat`) at start and every 6 hours. To ship an update, bump `version`
in package.json and run `npm run release -- --publish`. If Electron is the same, each copy
quietly downloads the new `app-<version>.asar` (about 8 MB, checked against its SHA-256)
into `%APPDATA%\RetroSat Party\updates`; `main.js` runs the newest one it finds there, so
the update goes in by itself the next time the app is opened — no prompt, just a small
"updated to X" note afterward. Settings › about shows the version and has an optional
"restart now". A release on a new Electron needs the whole zip, so the app shows a "get it"
link to the release page instead.

`node server.js` (or `start-retrosat.bat`) runs it in a web browser at
http://127.0.0.1:8788 instead.

Settings (favorites, volume, last channel) are kept in `%APPDATA%\RetroSat Party`, the
folder from the app's earlier name, so they survived the rename.

## Channels

- **Lineup + guide:** Pluto TV's US catalog and XMLTV guide from
  [i.mjh.nz](https://i.mjh.nz/PlutoTV/), played through the `jmp2.uk` stream
  redirect that [iptv-org/iptv](https://github.com/iptv-org/iptv) lists. Both are
  third-party, and pluto.tv is the official way to watch these channels.
- **Numbers** are assigned in category blocks in `server.js` (`BLOCKS`), and
  call signs are generated from the channel name (`CALL_SIGNS` for overrides).
- **`extras.json`** adds channels that aren't in the catalog, and `pinned` puts
  channels first in their block.
- `node tools/check-lineup.js` tests which channels respond right now (needs
  `cache/catalog.json`, which `node server.js` writes).

## How it works

`desktop.js` is the Electron app: it starts `server.js` inside the app and shows
the page in its own window. Stream hosts don't send CORS headers for localhost,
so the server relays the HLS playlists and segments. It binds to `127.0.0.1`
only and fetches nothing except lineup URLs and the URLs found inside the
playlists it served. Playback uses [hls.js](https://github.com/video-dev/hls.js)
1.5.17 (vendored in `public/vendor`).

## Credits

Doodle icons from [Flaticon](https://www.flaticon.com) (free license, attribution required):
[footprint](https://www.flaticon.com/free-icon/footprint_8304189),
[paw print](https://www.flaticon.com/free-icon/paw-print_12314218),
[cat whiskers](https://www.flaticon.com/free-icon/cat-whiskers_24674),
[fireworks](https://www.flaticon.com/free-icon/fireworks_7882917),
[star](https://www.flaticon.com/free-icon/star_9833038),
[star](https://www.flaticon.com/free-icon/star_9833010),
[rabbit](https://www.flaticon.com/free-icon/rabbit_12018498),
[pigeon](https://www.flaticon.com/free-icon/pigeon_9096194).
