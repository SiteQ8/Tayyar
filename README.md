<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Tayyar">
  </picture>
</p>
<!-- /logo -->

# Tayyar | تيار

**[tayyar.3li.info](https://tayyar.3li.info)**

<div dir="rtl">

**تيار** خادم تشغله على جهازك فيقرأ سجلات شفافية الشهادات العامة أولا بأول، ويقارن كل اسم في كل شهادة جديدة بقائمة علاماتك، فإذا ظهر نطاق يقلد علامة منها نبهك إليه وبين لك السبب، وواجهته بالعربية والإنجليزية.

في الموقع [tayyar.3li.info](https://tayyar.3li.info) صور الواجهة وفحص تجربه في متصفحك قبل أن تشغل شيئا.

![شاشة البث وفيها أرقامه والشهادات الواردة وجهات الإصدار](docs/img/live-ar.png)

## ما يفعله

- يقرأ نوعي السجلات، أي ما كان على مواصفة RFC 6962 وما يوزع قيوده في ملفات ثابتة، ويتحقق من توقيع السجل على رأس شجرته قبل أن يعتمد حجمها.
- يكشف التقليد بحرف من أبجدية أخرى، أو برقم مكان حرف، أو بخطأ إملائي، أو بامتداد آخر، أو بكتابة نطاقك الحقيقي داخل نطاق غيره، ويوحد الحروف العربية التي تلتبس كالكاف الفارسية مع العربية والألف المقصورة مع الياء.
- يعطي كل تنبيه درجة من 100 ويرسم دليلها على الاسم نفسه، فتظهر حروف العلامة والحرف الدخيل وكلمات الاستدراج.
- ينقل التنبيه من جديد إلى قيد المتابعة ثم إلى مغلق أو تنبيه كاذب ومعه ملاحظتك، وما تعده تنبيها كاذبا لا يعود إليك مع العلامة نفسها.
- يرسل التنبيهات الجديدة إلى أي عنوان ويب بصيغة JSON أو نصا قصيرا، ويوقعها إذا حددت مفتاحا سريا، ويبث الشهادات والتنبيهات على مسارات WebSocket.
- يحتفظ بآخر نصف مليون شهادة لتبحث فيها، ويعرض أكثر جهات الإصدار والامتدادات ورودا في آخر ساعة وحالة كل سجل وكم تأخر عنه.

![تفاصيل تنبيه وفيها سبب كل نقطة من درجته](docs/img/alert-ar.png)

## كيف يعمل

يأخذ تيار من قائمة Google للسجلات الموثوقة ما يقبل الشهادات اليوم، ويشغل لكل سجل قارئا مستقلا يتحقق من رأس الشجرة ثم يجلب القيود الجديدة، فإذا رد السجل بالرمز 429 خفف الطلب عليه ثم زاده بالتدريج.

وتسجل الشهادة الواحدة في سجلين أو ثلاثة، فيسقط تيار النسخ المكررة ويحلل كل شهادة مرة واحدة ويبثها، ثم يقارن أسماءها بقائمة المراقبة، وإذا تكرر الاسم نفسه خلال يوم أضافه إلى تنبيهه الأول بدل أن يصدر له تنبيها جديدا.

وفي تجربة يوم 25 سبتمبر 2026 قرأ 49 سجلا وأخرج منها نحو 1,200 شهادة غير مكررة في الثانية، بربع نواة تقريبا من المعالج.

## التشغيل

يعمل تيار على Node 22 أو أحدث بلا تثبيت ولا مكتبات إضافية، والخيار <code dir="ltr">--data</code> يحفظ القائمة والتنبيهات بين مرة وأخرى:

</div>

```sh
npx github:SiteQ8/Tayyar serve --data ./tayyar-data
# http://127.0.0.1:4000/
```

<div dir="rtl">

إذا احتاج فريقك إلى الوصول إليه فاحمه برمز وصول لا يقل عن 12 حرفا، ولك أن ترسل التنبيهات إلى نظامك موقعة:

</div>

```sh
TAYYAR_TOKEN='a long random secret' npx github:SiteQ8/Tayyar serve \
  --host 0.0.0.0 --data /var/lib/tayyar \
  --webhook text:https://example.com/hooks/tayyar --webhook-secret 'another secret'
```

<div dir="rtl">

ومن سطر الأوامر تختبر اسما على قائمتك، أو تتابع البث فلا يطبع إلا ما يطابقها:

</div>

```sh
npx github:SiteQ8/Tayyar check --watchlist watchlist.json examp1e-pay.test
npx github:SiteQ8/Tayyar watch --watchlist watchlist.json --format json
npx github:SiteQ8/Tayyar watch --keyword shop,bank --match '\.kw$'
npx github:SiteQ8/Tayyar logs --probe
```

<div dir="rtl">

وشرح الخيارات والمسارات وحقول الرسائل في القسم الإنجليزي أدناه، لأنها أسماء تقنية لا تتغير بين اللغتين.

## الخصوصية

لا تتصل الواجهة بأي جهة خارجية وخطها يأتي معها، ويستمع الخادم على جهازك فقط ما لم تغير ذلك، ولا يقبل تعديلا إلا من الصفحة نفسها، وإذا حددت رمز وصول طلبه لكل قراءة وكل تعديل وكل بث.

ولا يستعلم تيار عن اسم في DNS إلا بطلب منك أو بالخيار <code dir="ltr">--resolve</code> عند التشغيل، لأن الاستعلام قد ينبه صاحب النطاق إلى أن أحدا سأل عنه.

## إخلاء المسؤولية

نشر تيار ليبين كيف تعمل مراقبة شفافية الشهادات، فهو متاح كما هو بلا ضمان، ولا يتحمل صاحبه مسؤولية استخدامه ولا ما يبنى على نتائجه من قرارات، واحترام سياسة كل سجل تقرؤه مسؤوليتك أنت.

والتنبيه تقدير آلي، فورود اسم فيه لا يثبت أن أحدا أخطأ وغياب اسم عنه لا يثبت أنه سليم، والأسماء في الصور والأمثلة مختلقة، أما البث الذي تراه على جهازك فشهادات عامة من السجلات.

</div>

## What it is

**Tayyar** (Arabic for a current) is a server you run on your own machine. It reads the public Certificate Transparency logs as they grow, compares every name on every new certificate with a watchlist of your brands, and raises an alert, with its reasons, when one of them is imitated. The interface is in Arabic and English.

The site, [tayyar.3li.info](https://tayyar.3li.info), has the pictures and a check you can try in your browser before you run anything.

![The live screen, with its figures, the certificates arriving and their issuers](docs/img/live-en.png)

## What it does

- Reads both kinds of log, those that follow RFC 6962 and the static ones that serve their entries as tiles, and checks the log's signature on every tree head before it trusts the size.
- Finds names that imitate a brand with a letter from another script, a digit for a letter, a misspelling, another ending, or the brand's real domain written inside another one. Letters that read alike are folded before comparing, Arabic ones included: the Persian and Arabic kaf, the alef maksura and the yeh, the teh marbuta and the heh, and Arabic digits.
- Gives each alert a score out of 100 and draws the evidence on the name itself: the brand's letters, the odd letter with its code point, and the lure words.
- Takes an alert from new to acknowledged, then to resolved or false positive, with your note. The same name seen again within a day is added to its first alert, and a name marked as a false positive does not come back for that entry. The keys `j` and `k` move through the list, and `a`, `r` and `f` set the status.
- Sends new alerts to webhooks, signed when a secret is set, and streams certificates and alerts over WebSocket.
- Keeps the last 500,000 certificates for search, and shows the issuers and endings of the last hour, the state of every log and how far behind it the reader is. `/metrics` gives the figures as text that monitoring systems read.

## How it works

1. It loads Google's public list of trusted CT logs and keeps those that accept certificates today: usable or qualified, with a temporal shard that is current.
2. It runs one watcher per log. Each watcher reads the signed tree head (`get-sth`, or `/checkpoint` for static CT logs) and checks the log's signature on it.
3. It fetches the new entries: `get-entries` from RFC 6962 logs, data tiles and `/issuer/` from static CT logs.
4. It drops the copies of a certificate that arrive from other logs, parses each certificate once, and broadcasts it.
5. It checks every name on the certificate against the watchlist, and raises an alert when one imitates a watched brand.

Watchers learn each log's page size from its answers (some logs return 32 entries per call, most return 256), pipeline requests while catching up, halve their concurrency when a log answers 429, and jump to the newest entries when they fall too far behind, so the stream stays live.

In a live run on 25 September 2026, Tayyar read 49 logs and published about 1,200 unique certificates per second using about a quarter of one CPU core.

## Run it

Node 22 or later, no dependencies:

```sh
# the interface, at http://127.0.0.1:4000/
npx github:SiteQ8/Tayyar serve --data ./tayyar-data

# for a team, behind an access token
TAYYAR_TOKEN='a long random secret' npx github:SiteQ8/Tayyar serve \
  --host 0.0.0.0 --data /var/lib/tayyar

# without the interface
npx github:SiteQ8/Tayyar check --watchlist watchlist.json \
  examp1e-pay.test https://example.com.verify-account.test/login
npx github:SiteQ8/Tayyar watch --watchlist watchlist.json --format json > alerts.jsonl
npx github:SiteQ8/Tayyar watch --keyword shop,bank --match '\.kw$'
npx github:SiteQ8/Tayyar logs --probe
```

`tayyar --help` lists every option. The ones for `serve`:

| Option | What it does |
|---|---|
| `--data <dir>` | keeps `watchlist.json`, `alerts.jsonl` and the log positions in this folder; without it they live in memory |
| `--token <secret>` | requires this access token, at least 12 characters; `$TAYYAR_TOKEN` works too |
| `--webhook <url>` | posts new alerts here, as `json:URL` (the default) or `text:URL`; repeat it for more |
| `--webhook-min <level>` | the lowest severity to post: `low`, `medium` (the default) or `high` |
| `--webhook-secret <s>` | signs every webhook body with HMAC SHA-256 |
| `--resolve` | looks up the DNS records of every new alert |
| `--history <n>` | certificates kept for search, 500,000 by default |

A watchlist file for `check` and `watch` has the same shape the interface exports:

```json
{
  "items": [
    { "kind": "brand", "name": "Example", "domains": ["example.com"], "keywords": ["example"] },
    { "kind": "pattern", "name": "Kuwait domains", "pattern": "\\.kw$", "severity": "low" }
  ]
}
```

## How names are scored

A brand has its real domains, whose names and subdomains never raise alerts, and words that name it in any script. Each finding scores up to 100: high from 80, medium from 60, low below.

| Reason | Score | When |
|---|---|---|
| `embedded-domain` | 90, or 85 with hyphens | the brand's real domain is written inside another domain, as in `example.com.verify-account.test`, or with hyphens for dots, as in `example-com-login.test` |
| `homoglyph` | 85 | the name matches only once look-alike letters are folded |
| `tld-swap` | 75 | the brand's name under a different ending |
| `swap` | 75 | digits or letter pairs stand in for letters, such as `0` for `o` or `rn` for `m` |
| `typo` | 55 to 70 | one or two letters away from the brand; a four-letter brand also needs a lure word |
| `keyword` | 55 | a brand word in the name, though not in its ending; words under five letters must start a word |
| `subdomain` | plus 10 | the brand word sits in a subdomain of an unrelated name |
| `lure-word` | plus 15 | the name also carries a word such as login, verify, pay, parcel or fines, or an Arabic one such as دفع |
| `idn` | plus 5 | the name is internationalised |
| `pattern` | 45, 65 or 85 | a regular expression on the watchlist matched, at its low, medium or high severity |

![An alert's evidence, drawn on the name, with the reason behind each part of its score](docs/img/alert-en.png)

Every finding also carries `evidence`, one entry per reason: where in the name it sits (`at`, code point positions in the name as displayed, Unicode form included) and what it found, such as `chars` for look-alike letters with their `script` and `code`, `swaps` for digits and letter pairs, the misspelled `piece` and its `distance`, the lure `words`, or the endings the brand really uses (`real`). Alerts keep it, the API returns it, and the interface draws it.

## Endpoints

| Path | What it sends |
|---|---|
| `/` (WebSocket) | `certificate_update` messages without the DER bytes or the chain |
| `/full-stream` (WebSocket) | the same messages with `as_der` and the chain |
| `/domains-only` (WebSocket) | `dns_entries` messages with the names only |
| `/alerts` (WebSocket) | `alert` messages for new alerts, and `alert_update` when one changes |
| `/latest.json` | the 25 most recent certificates, oldest first |
| `/example.json` | the most recent certificate in full |
| `/stats` | engine, log and client figures |
| `/metrics` | the same figures and the watchlist's counts as text that monitoring systems read, one metric to a line with its `HELP` and `TYPE` |
| `/healthz` | liveness for load balancers |
| `/api/...` | the interface's API, below |

With a token set, every path except `/healthz` and the interface's own files needs a session cookie from `POST /api/session` or an `Authorization: Bearer <token>` header.

## Messages

Every certificate is published as one `certificate_update` message. These fields are fixed by the tests, so a client can rely on them:

| Field | Meaning |
|---|---|
| `message_type` | `certificate_update`, `dns_entries` or `heartbeat` |
| `data.update_type` | `X509LogEntry` for an issued certificate, `PrecertLogEntry` for a precertificate |
| `data.cert_index` | the entry's index in its log |
| `data.cert_link` | where the entry can be fetched from its log |
| `data.seen` | when Tayyar published it, in Unix seconds |
| `data.source` | the log's `name` and `url` |
| `data.leaf_cert.all_domains` | the names the certificate covers |
| `data.leaf_cert.subject` and `data.leaf_cert.issuer` | `C`, `ST`, `L`, `O`, `OU`, `CN`, `emailAddress` and `aggregated` |
| `data.leaf_cert.not_before` and `data.leaf_cert.not_after` | validity, in Unix seconds |
| `data.leaf_cert.serial_number` | the serial in hex |
| `data.leaf_cert.signature_algorithm` | for example `sha256, ecdsa` |
| `data.leaf_cert.is_ca` | whether the certificate may issue others |
| `data.leaf_cert.fingerprint`, `data.leaf_cert.sha1` and `data.leaf_cert.sha256` | hashes of the DER bytes |
| `data.leaf_cert.extensions` | decoded extensions such as `subjectAltName` and `keyUsage` |
| `data.leaf_cert.as_der` and `data.chain` | on `/full-stream` only |

A heartbeat arrives every 30 seconds. Clients do not need to send pings: the server pings them and drops connections that stop answering. This runs in a browser or in Node 22:

```js
const ws = new WebSocket('ws://127.0.0.1:4000/');
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.message_type !== 'certificate_update') return;
  console.log(message.data.leaf_cert.all_domains);
};
```

An alert message carries the alert as `data`: its `id`, `severity`, `score`, `reasons`, `domain`, `unicode` form when the name is internationalised, the `watch` entry it imitates, `status`, `note`, `count`, `created_at`, `last_seen`, `dns` once looked up, and `cert` with the issuer, validity, all names, the log and the entry's index and link.

## API

| Request | What it does |
|---|---|
| `GET`, `POST`, `DELETE /api/session` | whether sign-in is needed; sign in with `{"token": "..."}`; sign out |
| `GET /api/overview` | rate, logs, alert counts and the watchlist size |
| `GET /api/logs` | every log with its state, tree size and lag |
| `GET /api/insights` | the last hour by minute, with the top issuers and endings |
| `GET /api/search?q=&type=all` | the recent stream; `type` is `all`, `pre` or `crt` |
| `GET`, `POST`, `PUT /api/watchlist` | list the entries, add one, or replace them all |
| `PATCH`, `DELETE /api/watchlist/:id` | change or remove an entry |
| `POST /api/watchlist/test` | check `{"domain": "..."}`, a name or a pasted link, against the watchlist |
| `GET /api/alerts?status=new&severity=all&q=` | alerts, newest first, with counts |
| `GET /api/alerts.csv` | the same alerts as CSV, with spreadsheet formulas defused |
| `PATCH /api/alerts/:id` | set `status` and `note` |
| `POST /api/alerts/:id/dns` | look the name up in DNS |

Every change needs the `x-tayyar-request: 1` header and, from a browser, the same origin, so a page on another site cannot make one.

## Webhooks

`json:` posts `{"event": "alert", "alert": {...}}`. `text:` posts `{"text": "[high] examp1e-pay.test looks like Example, score 90 (...)"}`, which chat tools with incoming webhooks accept. Failed deliveries are retried after 5 and 30 seconds. With `--webhook-secret`, check the signature before trusting a body:

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

function signed(rawBody, header, secret) {
  const digest = createHmac('sha256', secret).update(rawBody).digest('hex');
  const want = Buffer.from(`sha256=${digest}`);
  const got = Buffer.from(header ?? '');
  return got.length === want.length && timingSafeEqual(got, want);
}
```

## Security and privacy

The interface makes no requests to anyone but its own server, and its typeface, Readex Pro, ships with it. The server listens on 127.0.0.1 unless told otherwise. With an access token, sessions live in an `HttpOnly`, `SameSite=Strict` cookie, wrong tokens are limited to ten a minute per address, and changes are refused without the `x-tayyar-request` header. Names are looked up in DNS only when you ask, or with `--resolve`, because a lookup can tell the domain's owner that someone asked. The server limits WebSocket clients per address (`--max-per-ip`), disconnects clients that cannot keep up rather than slowing everyone down, and serves its pages with a strict Content Security Policy. Everything it streams is already public in the logs.

## Development

```sh
npm test            # unit and end-to-end tests, offline
npm run preflight   # syntax, secret scan and README links, then the tests
```

The tests run offline against data recorded from public CT logs: part of a static CT data tile with its issuers, `get-entries` output, and signed tree heads. They also check that the message fields match this document and that the interface and the site are complete in both languages.

## Disclaimer

Tayyar is shared to show how Certificate Transparency monitoring works. It comes as is, without warranty of any kind, and its author accepts no liability for how it is used or for any decision based on its output. Respecting each log's usage policy is up to you.

An alert is an automatic estimate: a name in it is not proof that anyone did anything wrong, and a name missing from it is not proof that it is safe. The names in the pictures and examples are made up, while the stream on your own machine is public certificates from the logs.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Tayyar is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). A change in the log format or a newly found look-alike letter goes into the tool and its tests, and from there into what the book says about certificate transparency and lookalike domains. It adds:

- The path of a certificate step by step, from the signed tree head in the log to the analyst’s alert (chapter 7, Cryptography and Trust Infrastructure)
- A table of the letters the eye confuses in domain names, Arabic ones included (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- An exercise in triage, taking alerts from new to resolved and noting why (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://tayyar.3li.info/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يعمل تيار على جهازك فيقرأ سجلات شفافية الشهادات العامة، ويعرض لفريق الأمن كل نطاق جديد يقلد علامات مؤسسته.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يضاف إلى الأداة واختباراتها كل حرف مقلد جديد وكل تغيير في مواصفة السجلات، ثم يأتي ذلك في كلام الكتاب عن شفافية الشهادات وتقليد الأسماء.

- طريق الشهادة خطوة بخطوة من رأس الشجرة الموقع في السجل إلى تنبيه المحلل (الفصل 5، التشفير)
- جدول الحروف التي تلتبس على العين في أسماء النطاقات، ومنها حروف عربية (الفصل 7، أمن الشبكات)
- تمرين في فرز التنبيهات من جديد إلى مغلق، مع تدوين سبب القرار (الفصل 14، مراقبة الأمن والعمليات الأمنية)

في [صفحة عن الأداة](https://tayyar.3li.info/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT. The Readex Pro typeface in `web/fonts` and `docs/fonts` is licensed under the SIL Open Font License 1.1, in `OFL.txt` beside it. `readex-pro-figures.woff2` is a modified version of it that sets the digits on one width, under the same licence. The site's Geologica typeface in `docs/fonts` is licensed under the SIL Open Font License 1.1 too, in `geologica-OFL.txt` beside it.
