# Портфолио · source.

Одностраничник с моими пет-проектами: **FinTrack** (трекер денег, который
работает офлайн), **Pulse** (читалка Hacker News с кэшем и закладками), **CRM**
(контакты, сделки и задачи), **DaFit Mod** (модификация приложения фитнес-браслета)
и **tgmod** (десктопный Telegram-клиент на Kotlin/TDLib с темами и jar-модами). У FinTrack,
Pulse и CRM есть версии на Kotlin Multiplatform.

Живая версия: <https://fpvboy6757465.github.io/>

## Что внутри

- один `index.html`, один `styles.css`, один `app.js` — без фреймворков, сборки и CDN;
- локальные шрифты Manrope Variable и Unbounded Variable (`assets/fonts/`);
- скриншоты проектов (`assets/shots/`), галереи с переключением миниатюр;
- тёмная палитра Groove Box, белые кнопки без градиентов, без декоративных
  фоновых пятен и свечения;
- адаптив для десктопа и мобильных, `prefers-reduced-motion` (переходы
  отключаются), видимый фокус, семантические разделы и `aria-*`-атрибуты;
- раздел «Что честно не сделано»: ограничения проектов указаны прямо на странице.

## Локальный запуск

```bash
python3 -m http.server 8080
```

Откройте <http://localhost:8080>.

## Структура

```
portfolio/
├── index.html
├── styles.css
├── app.js
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── fonts/   # Manrope Variable, Unbounded Variable (woff2)
    └── shots/   # скриншоты FinTrack, Pulse, CRM, DaFit Mod
```

## Ссылки

- [FinTrack — демо](https://fpvboy6757465.github.io/fintrack/) · [код](https://github.com/fpvboy6757465/fintrack)
- [Pulse — демо](https://fpvboy6757465.github.io/pulse-hn/) · [код](https://github.com/fpvboy6757465/pulse-hn)
- [CRM — демо](https://fpvboy6757465.github.io/crm/) · [код](https://github.com/fpvboy6757465/crm)
- [FinTrack KMP — APK](https://github.com/fpvboy6757465/fintrack-kmp/releases/download/v1.0.0/FinTrack-1.0.0-debug.apk) · [код](https://github.com/fpvboy6757465/fintrack-kmp)
- [Pulse KMP — APK](https://github.com/fpvboy6757465/pulse-hn-kmp/releases/download/v1.0.0/Pulse-1.0.0-debug.apk) · [код](https://github.com/fpvboy6757465/pulse-hn-kmp)
- [CRM KMP — APK](https://github.com/fpvboy6757465/crm-kmp/releases/download/v1.0.0/CRM-1.0.0-debug.apk) · [код](https://github.com/fpvboy6757465/crm-kmp)
- [DaFit Mod — APK](https://github.com/fpvboy6757465/dafit-mod/releases/tag/v2.5.0-mod3) · [код](https://github.com/fpvboy6757465/dafit-mod)
- [tgmod — код](https://github.com/fpvboy6757465/tgmod)
- [Все репозитории](https://github.com/fpvboy6757465?tab=repositories)

## Лицензия

MIT — см. [LICENSE](LICENSE).
