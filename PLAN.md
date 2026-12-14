# Ebin & Tissa invitation: recreation plan

Reference: https://ebintissa.online/groom/ (inspected 14 Dec 2026, desktop and mobile).
Built with original code (the reference is a DigiWed template with an anti-clone lock, so its
source is not copied). Design values (colours, fonts, sizes, spacing, timings) are matched.

## Stack
Plain static site: `index.html`, `css/style.css`, `js/app.js`. No build step. Open `index.html`
directly or serve the folder. Fonts from Google Fonts (Cormorant Garamond, Cinzel, Caveat).

## Assets (loaded from the original hosts, not re-uploaded)
| Use | Source |
|---|---|
| Gate cover photo | imagedelivery.net …541b2be3…/w1200 |
| Hero film | r2.dev …/hero-clouds.mp4 (poster …f693b224…/w900) |
| Background music | r2.dev …/bgm_track-202611251856.mp3 |
| Page sky / dark panel textures | ebintissa.online/groom/assets/bg-clouds-soft.jpg, bg-clouds-deep.jpg |
| Cathedral arch illustration | imagedelivery.net …ea37a394…/w900 |
| Gallery (15 photos), wedding party (8 avatars) | imagedelivery.net (IDs listed in `js/app.js`) |
| Wedding card download | ebintissa.online/groom/wedding-card.jpg |

## Section order (exactly as the reference)
1. **Gate** – full-bleed cover photo with slow zoom drift, white scrim, hairline gold frame, cross,
   "Holy Matrimony", gold-gradient names, date, "Open Invitation" button. `?guest=Name` shows "Dear Name".
2. **Hero** – full-screen film played once, muted; names fade up when it ends (15 s backstop);
   scroll cue with nudging arrow.
3. **Verse band** (#verse) – navy cloud panel, gold cross crest, "Joined by God", Mark 10:9, date strip.
4. **Marquee** – endless italic name/venue ticker.
5. **Countdown** – to 30 Dec 2026 11:00 IST; flips to "Together For" count-up afterwards.
6. **The Celebration** (#details) – lead paragraph + three event cards (I Madhuram Veppu, II Holy
   Matrimony with arch illustration, III Reception) with map and Google Calendar buttons.
7. **Families** (#family) – navy panel, groom/bride blocks with parents, address, siblings, ring emblem.
8. **Wedding party** (#party) – groom's side (6) and bride's side (2) round avatars.
9. **Wedding film** (#film) – framed 16:9 box, "Video coming soon", like button.
10. **Our Moments** (#gallery) – horizontal snap carousel of tilted polaroids with washi tape, dots.
11. **Blessing** – Numbers 6:24–26.
12. **RSVP** (#rsvp-sec) – name, accept/decline, per-event checkboxes with guest counters, note,
    success card, "Your RSVP" summary with edit; WhatsApp/phone contacts.
13. **Wishes** (#wishes) – optional photo, name, message, likes, video wishes rail + reel viewer.
14. **Footer** – names, venue, save card, PDF, DigiWed credit and social links.

Global: fixed sky background, falling blue petals (14), top progress bar, nav bar that appears
after 72% of the first screen, reveal-on-scroll, gentle auto-scroll that rests at each section and
stops at RSVP (pauses on any touch/scroll for 10 s), music toggle, toast messages, print/PDF styles.

## Deliberate differences
- **RSVPs, wishes, likes and video wishes are stored in the browser (localStorage / IndexedDB).**
  The reference writes to its own Firebase database, which belongs to the original site; to share
  them across guests you'd plug in your own backend (one place in `js/app.js`: `Store`).
- **Existing guest wishes are not copied** (they are other people's messages).
- **The owner admin panel (PIN, uploads) is not recreated**; it depends on DigiWed's upload service.
- Event filtering via `?events=` is supported (a = Madhuram Veppu, b = Holy Matrimony, c = Reception).
