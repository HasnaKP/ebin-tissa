# James & Amelia wedding invitation

Same site, sections, wording, animations and intro film as the reference
(https://ebintissa.online/groom/), with only the couple's details replaced by demo details.

## Demo couple
- Groom: James William (son of Thomas William & Elizabeth William)
- Bride: Amelia Grace (daughter of Robert Grace & Catherine Grace)
- Siblings, wedding party, house names and contact numbers (+91 00000 0000x) are fictional placeholders.
- Dates, events, venues, timings, verses and all other wording are unchanged from the reference.

## Files
- `index.html` – content, in the original section order
- `css/style.css` – design, animations, mobile layout
- `js/app.js` – intro gate + film, countdown, gallery, wedding party, RSVP, wishes, music, petals, auto-scroll, card download

## Intro (protected, unchanged)
- `index.html`: `#gate` block and the hero `<video id="film-hero">` (original hero-clouds.mp4 and poster)
- `js/app.js`: the gate click handler, `startFilm()` and `titleHero()`
- `css/style.css`: gate, hero, `.hero-names` and scroll-cue rules

## Photos
- Gate cover and the 15 gallery photos: free-licence Unsplash wedding photos (bride in white gown/veil, groom in suit).
- Wedding party shows initials (no personal photos).
- Unchanged: intro film + poster, cathedral illustration, cloud textures, music.

## Data
RSVPs, wishes and video wishes are saved in each guest's browser (localStorage / IndexedDB).
