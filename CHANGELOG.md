# Changelog

## Unreleased

- The Arabic of the interface, the site and the README is written again in plainer words, without vowel marks. An alert is now new, acknowledged, closed or false (جديد، قيد المتابعة، مغلق، تنبيه كاذب), and a precertificate is شهادة تمهيدية.
- A character that adds no letter, such as the tatweel, is explained as dropped before comparing. The interface used to say that it reads as nothing.
- The site is shorter and opens with a notice on the first visit, and it has a tour.
- A page explains Tayyar with one run drawn to scale, from the entries it read to the alerts it raised, and with the points of one name under the letters that earned them. A ten second film of the interface at work opens the page and the README.
- The interface and the site have quieter colours: graphite, petrol, brass and orange. A look-alike letter now stands in a thin frame instead of on a coloured block, and Tayyar has a new sign.
- The pictures are taken again from a run against practice logs, with made up names only.
- A brand's word that stands only in the ending of a name no longer raises an alert. A brand called Shop used to be told about every name under `.shop`.
- Once every alert has been handled, the list says that nothing is new. It used to say that there were no alerts yet and to ask for a brand.
- A view opens at its top, and where you left it when you come back. On a phone, going from the stream to the alerts used to land at the foot of the page.

## 0.4.0 (6 November 2026)

- The interface is refined on one scale of type, spacing and colour, which a test enforces, with complete light and dark themes and stronger contrast in the light one.
- On phones and tablets the tabs sit at the bottom of the screen, within reach of a thumb. On phones a lost connection is said in full on a strip under the bar, and every view and the sign-in screen fit a 320 pixel screen.
- Every view says plainly when a load fails and offers Try again, which keeps focus while it retries and hands it to the view's heading when it works. Alerts and Logs show their shape while they load, and Search has a sentence of its own when there is nothing to search yet.
- Digits share one width, so figures hold still as they count, and matched names in the stream are underlined as well as coloured.
- A skip link, a label for every field, focus kept when a drawer closes on a row that has gone, and motion that follows the system's reduced motion setting.
- The sign-in error follows a switch of language, a log added with `--log` names its operator in the reader's language, and a failed upload no longer blames the watchlist file.
- The site is redesigned around the letters Tayyar reads as one: a name to try in the browser with the same checks as the tool, the letters it folds with their code points, the ten reasons with their scores, how it works, and the real screens, in Arabic and English, laid out for phones first.
- The site sets its display lines and the Cyrillic and Greek letters it shows in Geologica, served with the site under the SIL Open Font License 1.1.

## 0.3.1 (25 September 2026)

- Arabic text in the interface and on the site uses Readex Pro, served by Tayyar and the site themselves rather than by a font service, with its licence alongside.

## 0.3.0 (25 September 2026)

- Every alert explains itself: the name is drawn with the brand's letters, the look-alike characters and the lure words marked, and each reason shows its evidence, such as the script and code point of a look-alike letter, the swapped characters, or how many letters a misspelling is away. The watchlist's name tester shows the same, and findings carry the evidence in the API.
- A How it works panel on the Logs page counts every stage live, from the logs read to the alerts raised and the webhooks sent.
- The real domain written with hyphens for dots, as in `example-com-login`, counts as the real domain written inside a name.
- A name marked as a false positive stays quiet for that watchlist entry from then on.
- Keys for triage in the alerts view: `j` and `k` move, Enter opens, `a`, `r` and `f` set the status, `/` searches.
- `/metrics` serves figures as text that monitoring systems read.

## 0.2.2 (25 September 2026)

- Tayyar is shared to show how Certificate Transparency monitoring works: the README, the site, the interface and `--help` now say it comes as is, without warranty.
- The watchlist shows its domains and words with proper spacing in both languages.

## 0.2.1 (25 September 2026)

- The interface footer, `tayyar --help`, the package homepage and the user agent sent to the logs now point at https://tayyar.3li.info.

## 0.2.0 (25 September 2026)

A full interface, a watchlist and alerts.

- Watchlist of brands and patterns, checked against every name on every new certificate.
- Look-alike detection: the real domain written inside another, look-alike letters from other scripts, digits and letter pairs for letters, misspellings, another ending, lure words in English and Arabic, and Arabic letters that read alike, such as the Persian and Arabic kaf.
- Alerts with a score, reasons in plain words, statuses, notes, repeats counted within a day, CSV export and DNS lookups.
- Webhooks as JSON or text, signed with HMAC SHA-256, retried after a failure.
- Interface in Arabic and English: live stream with the last hour's issuers and endings, alerts, watchlist with a name tester, import and export, search over the last 500,000 certificates, and the state of every log.
- Optional access token with a strict session cookie, and changes refused from other sites.
- `--data` keeps the watchlist, alerts and log positions between runs.
- Command line: `check` tests names against a watchlist file, and `watch --watchlist` prints only the certificates that imitate a watched brand.
- WebSocket stream of alerts at `/alerts`.
- Site at https://tayyar.3li.info.

## 0.1.0 (25 September 2026)

First release.

- Reads every usable RFC 6962 and static CT log in Google's list of trusted CT logs, and checks the signature on every tree head and checkpoint.
- Streams certificates over WebSocket at `/`, `/full-stream` and `/domains-only`, with `/latest.json`, `/example.json`, `/stats` and `/healthz`.
- Drops the copies of a certificate that arrive from other logs, learns each log's page size, and backs off when a log answers 429.
- Command line: `serve`, `watch` with keyword and regular expression filters, and `logs` with a live signature probe.
- Live viewer page in Arabic and English that makes no third-party requests.
- No dependencies. Needs Node 22 or later.
