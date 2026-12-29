# littlemonsters.app — the website (tracker acc36)

What's here is everything the littlemonsters.app website serves. Started 1 Dec 2026.

- `.well-known/assetlinks.json` — lets Android open `https://littlemonsters.app/join/…` and `/p/…` links straight in the app
  (the app claims those two paths in `app.json` › `android.intentFilters`, `autoVerify: true`).
  - Fingerprint today: the EAS test builds' key (SHA-256 80:65:F4:…:3D:8F, from expo.dev › Credentials, see Project doc claude/google-signin-dec1.md).
  - BEFORE the first Google Play build: add Play's own "App signing key certificate" SHA-256 as a SECOND line in
    `sha256_cert_fingerprints` (keep the EAS one). Tracker acc48.
  - Must stay at exactly this path, served as application/json, with NO redirect.
- `.nojekyll` — empty on purpose: without it GitHub Pages hides folders that start with a dot (like `.well-known`).
- `CNAME` — tells GitHub Pages the site's address is littlemonsters.app.

Later pages (delete account, home page for Google's sign-in screen) go in this folder too.

## Privacy policy and Terms (3 Dec 2026, tracker rel3)
- `privacy/index.html` → littlemonsters.app/privacy/ · `terms/index.html` → littlemonsters.app/terms/.
- Made by `../docs/website-legal/make_legal.py` from the words in `../docs/website-legal/content.py` (kept outside this folder so they aren't published). Edit content.py, then run `python3 docs/website-legal/make_legal.py website` from the app folder.
- The Get page footer (index.html = 404.html = join/index.html) links to both.

## Where the live site comes from
The live site is the public GitHub repo **carmelshay/littlemonsters-site** (GitHub Pages, branch `main`, root folder),
set up 1 Dec 2026. This folder is a copy — change the repo, and keep this copy in step.
DNS (Namecheap › littlemonsters.app › Advanced DNS): A `@` → 185.199.108.153 / .109 / .110 / .111, CNAME `www` →
`carmelshay.github.io.`, TXT `_github-pages-challenge-carmelshay` (GitHub's domain check — keep it).

## The "Get Little Monsters" page (1 Dec 2026, tracker acc53)
- `index.html` and `404.html` are the SAME file. GitHub Pages shows `404.html` for every address that has no file, so:
  - `/join/<code>` shows the invite page: asks Supabase `invite_peek` (no sign-in, the app's public key) who sent it, then "… invited you!", the code to type, "Open this link again" (on Android it opens the app straight away), and the Google Play badge.
  - `/p/…` (poll links) and any wrong address show the home page (wrong addresses with "We couldn't find that page"). Poll links get their own page once polls really open from a link.
  - On a computer (900 px wide or more) the page is the GL4-A layout with a QR code of the same address, the egg in the middle like the app's QR.
- Designs: Monster Pass Canvas, page 6 · Profile, boards GL1 (invite), GL3 (home), GL4-A (computer), GL5 (the link picture).
- `assets/share.jpg` is the picture chats show next to the link (GL5: the egg monster, HELLO).
- `join/index.html` is the SAME file again (2 Dec 2026, tracker acc58). Invite links are `littlemonsters.app/join/?code=K7M2QX4P`
  since then: `/join/` is a real page, so WhatsApp and other chats show the link picture. The older `/join/K7M2QX4P` still works
  (through `404.html`), but GitHub labels it "not found" and chats skip the picture for it.
- Edit `index.html` and copy it over `404.html` AND `join/index.html`.

## The sign-in code page (3 Dec 2026, tracker acc60)
- `code/index.html` is the SAME file again (so index.html = 404.html = join/index.html = code/index.html — copy over all four).
- `littlemonsters.app/code/?c=482913` is where the code email's "Open code in app" button goes. With the app installed
  (and `app.json` claiming `/code/`, from the next BUILD) the app opens instead. This page is for everyone else: CODE behind
  the still egg, "Here's your code", the code in the email's mint pill with Copy, "Works once, for 10 minutes", and
  "Open code in app" (same words as the email; Android: straight into the app, no app = Google Play). Computer: a QR of the same link + the code.
  No code in the link: the looking monster, "This link has no code".
- It NEVER sends the code anywhere (no Supabase call): email scanners open every link, and only the app may check a code.
  It also adds `noindex` so search engines skip it.

## The delete-account page (live 5 Dec 2026, tracker d4c)
- `delete/index.html` → littlemonsters.app/delete/. Its own file (not a copy of index.html).
- Board: Monster Pass Canvas, page 6 · Profile, DA2 (DA-Web-Delete). Same look as Privacy and Terms.
- Steps: your email → the usual 6-digit code (asked with "don't make a new account", so an address with no account gets
  no email and no account; the page looks the same either way and never says which) → "Delete you@email.com?" → deleted.
- It talks to the account service straight from the browser with the app's PUBLIC key (the same one index.html has):
  the code check, who the person would leave (`my_pairs`, `my_pass`), their own photo files (removed first), then
  `delete_my_account()` (docs/accounts/011 and 012). Nothing is saved in the browser; "Keep my account" signs the page out.
- Shay's picks (5 Dec 2026): Peach page, the giant word DELETE, the monster Gustavo #1465 (`assets/monster-delete.webp`),
  the same monster as the app's Delete account modal.
- Left out on purpose until Monster Pass can really be bought (tracker pay2): the "Paying monthly? Cancel first" row and
  note. They are in the file, hidden behind `PAID_PASS = false`.
- No computer layout on the board: on a wide screen the phone column sits in the middle.
- Still to follow: the Privacy page's "Delete your account" line (docs/website-legal/content.py) and the Play Console
  data-safety form point to https://littlemonsters.app/delete/.

## Poll pages: web voting (9 Dec 2026, tracker wv21) — LIVE
- `p/index.html` → littlemonsters.app/p/?c=<code> (the vote link) and `r/index.html` → /r/?c=<code> (the winner link from
  "Share the winner"). The same file except the link lines at the top (title, description, picture): edit p/index.html,
  copy it over r/index.html, then put r's lines back ("Baby name poll results · Little Monsters", "See which name won",
  assets/share-poll.jpg). Link pictures: assets/share-vote.jpg (VOTE + the egg monster) for /p/, assets/share-poll.jpg
  (POLL) for /r/, made like share.jpg (HELLO). Voters' faces are saved online (script 017, p_face).
- Built from the approved boards WV2–WV6, WV9, WV10 (phone) and WV12 (computer, 900 px wide or more: the poll on the left,
  the phone page in a panel on the right), Monster Pass Canvas, page 5 · Polls.
- Talks only to the online functions of script 010 (poll_page, web_vote, web_comment, web_comment_edit,
  web_comment_delete, web_idea) with the app's publishable key. A browser keeps a random id (localStorage lm-browser),
  and the name and face it typed (lm-voter-name, lm-voter-face).
- Monster pictures come from Supabase Storage (art/monsters/monster-<id>.webp); the poll's copy (`card`, written by the app)
  gives each name's monster (options.art), meaning (options.meaning) and, if the app sends it, its card colour
  (options.colour {name: {main, lite}}; without it the Match card is mint).
- LIVE since 9 Dec 2026 (Shay's yes 08:12): p/, r/ and the two pictures are in the repo carmelshay/littlemonsters-site.
- A poll gets its code once the app update with web voting (wv22) is on the phone and the poll is shared; until then an old title link shows "This poll isn't here".

## The App Store badge (15 Dec 2026, tracker ip6)
- `assets/stores.js` holds the two stores for EVERY page (index.html and its three copies, p/, r/, swipe/). One switch:
  `APP_STORE`. Empty (today) = no iPhone app: the site acts exactly as before (Google Play only; iPhones get "Not on iPhone yet").
- The day the App Store page exists: put Apple's OFFICIAL black badge at `assets/app-store-badge.svg` (from
  developer.apple.com/app-store/marketing/guidelines; never redrawn), then paste the App Store address into `APP_STORE`.
- Then: App Store badge first, Google Play next to it at the same height (Apple: App Store first; Google: Play never smaller),
  a quarter-height gap; iPhones see only the App Store, Android only Google Play, computers both; the footer gets Apple's
  credit line ("Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.") for
  whoever sees Apple's badge; the computer QR card says "for iPhone and Android"; on an iPhone the invite card says
  "Type this code in the app" (an iPhone can't open the app from a link on this same site).
- Canvas: Monster Pass Canvas, page 6 · Profile, boards GL4-A, tweak appStore.

## Languages: Spanish, French, German, Italian, Arabic, Hebrew (25 and 26 Dec 2026, tracker heb7, heb8)
- `assets/lang.js` holds everything: which language, the words, right to left for Hebrew and Arabic, the drop-down. Pages with it: index (= 404 = join = code), p, r, swipe, help, delete. It is MADE on the Mac by `docs/website-lang/words/build.py`; change the words there.
- The pages stay written in English. When a line on a page changes, add it in every language; a line that isn't there shows in English. What people typed (names, poll titles, comments) is never translated: `data-own` and SKIP.
- A page opens in the browser's first language when it is one of ours, else in English. `?lang=he`, `es`, `fr`, `de`, `it`, `ar` or `en` on any address forces a language.
- The drop-down is at the foot of each page, for everyone (Shay, 25 Dec). The Hebrew row is added only for browsers that list Hebrew or are on Israel time. Flags: `assets/flags/`. Not on /swipe/.
- No beta tags since 27 Dec 2026 (Shay). In every language but English a line under the drop-down's list says some translations are new, with "Tell us" (mail to hello@), as on the app's Language page.
- /privacy/ and /terms/ have a page per language (/privacy/it/ and so on), made by `docs/website-legal/make_legal.py`. The English text is the binding one. The Hebrew link there follows the same rule as the Hebrew row.
- Still English: the link pictures and titles shown in chats, and Google's trademark line.
- `assets/fonts/`: Hebrew letters of Assistant and Rubik, Arabic letters of Rubik (free licence, files beside them).

## Follow us icons (29 Dec 2026, tracker mk8)
- `assets/social.js`: the one list of social links, for the home page and the Help page (elements with `data-social`).
  Not on invite, sign-in code, delete account or poll pages. TikTok shows by itself once its address is filled in there.
- On a computer the icons sit beside the language button (`.dk-corner`; assets/lang.js puts the button in it).
