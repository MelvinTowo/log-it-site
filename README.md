# log-it-site

Website for the Log it iOS app, served by GitHub Pages at https://logit.melvintowo.com.

- `/` — landing page
- `/privacy/` — privacy policy (App Store privacy policy URL)
- `/support/` — support page (App Store support URL)

Plain static HTML, no build step. Page text comes from `docs/specs/release.md` in the app repo.

## Launch intro

On the first page a visitor opens in a browser session, the app's launch animation plays: two white rings and the LOG IT wordmark flicker on over black (the page background in dark mode), then lift away (`intro.js`, timing copied from `Features/Splash/SplashTimeline.swift`). It's skipped with Reduce Motion, can be skipped with a click or tap, and a CSS failsafe hides it after 3 s if the script doesn't run. The wordmark font is Bebas Neue (SIL Open Font License 1.1, https://openfontlicense.org).
