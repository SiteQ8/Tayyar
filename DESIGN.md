# Design notes

Tayyar means a current. The interface is dark by default because it stays on screen all day in a monitoring room, and it has a complete light theme that follows the system. Its values are the tokens at the top of `web/app.css`, and a test in `test/i18n.test.js` fails when a size, a space, a colour or a timing is written outside them. The site takes its values from the top of `docs/site.css`.

## Colour

Three colours carry a meaning in the interface, and none of them is used for anything else.

| Colour | Dark | Light | Meaning |
|---|---|---|---|
| Sea green | `#56c8b8` | `#087266` | an issued certificate, the brand's letters in a name, the current tab, the main button of a form |
| Amber | `#e6b04c` | `#8f5c00` | a precertificate, medium severity, lure words |
| Coral | `#ff7c6a` | `#c42d3f` | a match, high severity, a look-alike letter, an error |

A colour never stands alone. A ring marks a precertificate and a dot an issued certificate, every score has its severity in words, and a matched name is underlined.

## The name

The one thing only Tayyar draws is the name with its evidence on it: the brand's letters underlined, the look-alike letter tinted, the lure words dotted. The site and the interface draw it the same way, always left to right, as an address bar shows it.

## Type

- Readex Pro sets both languages in the interface. Its digits come from `readex-pro-figures.woff2`, where they share one width, so figures do not move as they count.
- Domain names, patterns and fingerprints are set in the monospace face of the system, where `rn` and `m` are easy to tell apart.
- On the site, Geologica sets the headings and the Latin, Cyrillic and Greek letters, because a look-alike letter has to be drawn in the same design as the letter it imitates.

## Layout

- Arabic runs right to left and gets more line height. The sizes are the same in both languages.
- Up to 64rem the tabs move to the bottom of the screen. Up to 40rem rows become two lines, and the page never scrolls sideways.
- Surfaces are flat: a tone step or a hairline separates them. Only the short message at the bottom has a shadow.
- Movement is short and says something happened. It stops when the system asks for less motion.

## Names in pictures and examples

Example names end in `.test` or belong to `example.com` and `example.net`, which are reserved for this. No real brand and no stranger's domain appears on an alert, in the watchlist or in a picture.
