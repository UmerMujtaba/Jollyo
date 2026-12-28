# KidduZone — Redesign, Monetization & Roadmap Plan

_Last updated: 17 Dec 2026_

Design source: the **KidduZone App Screens** canvas and the **KidduZone design system** (direction: _storybook world, clean premium_).

---

## 1. What changed in this update

### 1.1 Design foundation (new)
| Area | File(s) | Notes |
|---|---|---|
| Design tokens | `src/theme/index.js` | Palette, one accent per subject, type scale, spacing, radius, soft shadows. Single source of truth. |
| Fonts | `src/assets/fonts/Baloo2-*.ttf`, `Nunito-*.ttf` | Baloo 2 (display) + Nunito (body), static weights. SIL Open Font License. |
| UI kit | `src/components/kz/*` | `KZButton`, `IconButton`, `KZCard`, `ProgressBar`, `TopBar`, `AnswerTile`, `FeedbackSheet`, `Kiddu` (vector mascot, 5 poses), `Icon` (thick-stroke set), `KZTabBar`, `ParentalGate`, `LoadingState` / `ErrorState` / `EmptyState` / `InlineError`, `OfflineBanner`, `ErrorBoundary`, typography (`H1`, `H2`, `Title`, `Body`, `Label`…). |

### 1.2 Screens and app shell
| Screen / area | Status |
|---|---|
| Bottom tab bar | **Done.** Floating white bar; active tab becomes a soft pill with its label; haptics; a11y tab roles. |
| Home | **Done.** Storybook world map (Number Forest → Shape Beach → Animal Jungle → Letter Town → Quiz Castle), Kiddu at the current place, live alphabet progress, “Up next” card, profile fetch with retry and an inline error, kid-safe banner. |
| Premium | **Done.** Real store plans via Google Play Billing (react-native-iap), Best Value preselected, parental gate before buy/restore, loading / error / pending / cancelled / already-owned states, auto-renew disclosure, “Premium is active” state. |
| Settings (parent zone) | **Updated.** Grown-ups check once per session; kid-safe banner. Visual restyle still pending (uses old components). |
| All buttons app-wide | **Updated.** `TouchableButton` now renders the new pill button, so every existing screen picks up the new look. |
| App root | **Updated.** `ErrorBoundary` (reports to Crashlytics), `PurchasesProvider`, `OfflineBanner`, AdMob init. |

### 1.3 Full-app migration (update 3, 18 Dec 2026) — screens now follow the design canvas
Every screen in the canvas now has a matching React Native screen built from `src/components/kz`, with the canvas copy, Baloo 2 / Nunito type and the token palette:

| Canvas screen | App file | Notes |
|---|---|---|
| Onboarding 1–3 | `screens/auth/onBoarding` | Easy Learning / Learn With Help / Get Rewards, Skip, dots, Next → Get Started |
| Log in, Sign up | `screens/auth/login`, `signUpScreen` | “Welcome back!”, “Let's begin!”, inline errors on Log in |
| Create child profile | `screens/auth/profile` | “Who's playing?”, name, age chips 3–8, Boy/Girl cards, 1 of 2 |
| Pick interests | `screens/auth/intersets` | “What do you love?”, tinted 2-column cards, “Continue · N picked” |
| Home | `screens/bottom/home` | Storybook map + Up next |
| Alphabet lessons | `exerciseScreens/alphabetExercise` | A–Z grid, star / Play states |
| Voice practice + Great job! | `exerciseScreens/alphabetExerciseMain` | Big letter card, mic (idle / listening), success screen |
| Quiz (Numbers, Shapes, Animals, Mixed) | `exerciseScreens/*` via `kz/QuizScaffold` | Close + “4/12”, question + speaker, answer tiles, Awesome! / Almost! sheet, Quiz complete |
| Speak hub | `screens/bottom/pronounciation` | “Let's Speak!”, “Tap a card. Listen. Say it!” |
| Pronunciation boards (6) | `pronounciationScreens/*` via `kz/WordCard` | Picture/colour cards pop with sound bars + speech bubble |
| Poems list, player | `pronounciationScreens/poems`, `poemMusic` | “Poems & Songs”, Most loved card, All songs |
| Draw (+ Drawing saved!) | `screens/bottom/canvas` | Header Save, hint, toast with Kiddu |
| Rewards (+ empty) | `screens/bottom/reward` | My Stickers, section cards |
| Settings | `screens/bottom/setting` | PARENT ZONE, profile card, This week, stats, menu, screen time |
| Manage screen time + Time's up | `atoms/manageScreenTimer`, `kz/ScreenTimeGuard` | Ring + 15/30/45/60; real daily tracking; Time's up overlay with grown-ups “more time” |
| Premium | `screens/bottom/premium` | Plans, parental gate |
| User guide | `screens/bottom/userGuide` | 5 swipeable steps |
| Coming soon | `screens/underProgressScreen` | Builder Kiddu |

**Known gaps:** the OTP screen is still commented out (the app uses email + password, so it isn't in navigation). Illustrations are vector placeholders until the painted art is generated. Bug fixed on the way: the quiz speaker button called `crashlytics().crash()` and crashed the app on every tap.

---

## 2. Setup steps after pulling this change

1. `npm install` (adds `react-native-google-mobile-ads`, `react-native-purchases`). If npm reports a peer conflict with React Native 0.88, install the latest versions of both packages: `npm i react-native-google-mobile-ads@latest react-native-purchases@latest`.
2. Link the new fonts: `npx react-native-asset` (uses `react-native.config.js` → copies to Android assets and adds `UIAppFonts` + Xcode resources).
3. `npm run pod-install`.
4. Fill in keys:
   - `src/services/purchases/purchasesConfig.js` → Play subscription ids (`kiddu_premium_1m/3m/6m`) and fallback prices.
   - `app.json` → replace Google's **test** AdMob app IDs with your real ones (keep test IDs during development).
   - `src/services/ads/adsConfig.js` → real banner unit IDs (debug builds always use test ads).
5. Rebuild both apps (`npm run android`, `npm run ios`). The redux store gained `premiumReducer`; redux-persist adds it automatically.

> These changes have not been compiled on a device yet (no `node_modules` in the shared folder). Expect to fix small issues on the first build.

---

## 3. Current version (v1.0) — functionality

**For kids**
- Onboarding (3 slides), Home learning map with progress.
- Quizzes: Alphabets (26 lesson sets), Numbers (“how many?”, 12 rounds), Shapes, Animals, Mixed Quiz.
- Voice practice for letters (speech recognition + TTS), pronunciation boards: Alphabets, Numbers, Shapes, Animals, Vehicles, Colors.
- Nursery poems list + music player (Cloudinary audio).
- Drawing canvas (colours, eraser, undo, clear, save).
- Sticker rewards by category, Lottie celebrations, click sounds, haptics.

**For parents**
- Email/password auth (Firebase), child profile (name, age, gender, avatar), interests.
- Parent zone behind a grown-ups check: profile, activity calendar, screen-time limit, user guide, premium, logout (clears local progress).
- Premium subscription (1 / 3 / 6 months) with restore.

**Platform**
- Redux Toolkit + redux-persist (works offline with cached progress and profile), Firestore sync, Crashlytics, i18n (EN/FR/ES/NL/AR files), offline banner, global error boundary.

---

## 4. How we make money

### 4.1 Model: freemium + subscription (primary), kid-safe ads for free users (secondary)
| | Free | Premium |
|---|---|---|
| Lessons | Letters A–E, Numbers 1–5, 1 shape set, 1 animal set, 3 poems | Everything, plus new monthly packs |
| Voice practice | 5 per day | Unlimited |
| Stickers | Basic set | All sets + weekly new stickers |
| Ads | Small banner in Home (below the map) and the parent zone only | None |
| Multiple child profiles (v1.2) | 1 | Up to 4 |

**Plans** (create in Play Console + App Store Connect, one subscription group):
| Product ID | Period | Suggested price (PKR) | Notes |
|---|---|---|---|
| `kiddu_premium_1m` | 1 month | Rs 400 | |
| `kiddu_premium_3m` | 3 months | Rs 1,100 | ~8% saving |
| `kiddu_premium_6m` | 6 months | Rs 2,000 | **Best Value**, preselected; add a 7-day free trial |

Use the stores' local pricing tiers for other countries. Test price points after launch (Play Console price experiments).

**Why RevenueCat:** one API for Google Play Billing and StoreKit 2, server-side receipt validation, cross-device entitlement tied to the parent's Firebase UID, renewal/grace-period/refund handling, and webhooks. Free to start; a small revenue share above a threshold (check current RevenueCat pricing).

**Purchase flow (implemented):** Premium → pick plan → **parental gate** → store sheet → result. Handled outcomes: success, cancelled (silent), pending (Ask to Buy / pending card), already owned (prompt to restore), network error, store error, purchases disabled by Family/Screen Time, restore with nothing to restore. Entitlement is cached in redux so Premium keeps working offline.

**Still to do for paywall gating:** add an `isPremium` check where locked content opens (lesson lists, voice-practice counter, sticker packs) and route to Premium through the parental gate. Never show the paywall in the middle of a lesson.

### 4.2 Other revenue options (later)
- **Lifetime unlock** (one-time IAP) for parents who dislike subscriptions.
- **Content packs** (e.g. Urdu alphabet, Arabic letters, phonics) as one-time purchases.
- **Schools / tutors plan** (B2B, per-classroom licence, web dashboard) — v2.0.
- Avoid: rewarded ads, interstitials, loot-box style rewards, and pay-to-continue prompts aimed at children (not allowed for kids audiences and they damage trust).

### 4.3 AdMob — how it is integrated safely
Implemented in `src/services/ads/`:
- Every request is **child-directed** (`tagForChildDirectedTreatment`), **under age of consent** (`tagForUnderAgeOfConsent`), **max rating G**, and **non-personalized** (`requestNonPersonalizedAdsOnly`).
- Android manifest **removes the AD_ID permission** (required for Families apps). No App Tracking Transparency prompt on iOS (not allowed for kids).
- **Placements:** Home (below the map, away from the big buttons) and the parent zone only. **Never** in lessons, quizzes, voice practice, drawing, the poem player, or around rewards. Banners are labelled “Ad”, hidden for Premium users and when offline, and collapse silently if no ad loads.
- **iOS is off by default** (`ADS_ENABLED.ios = false`): apps in Apple's **Kids Category** may not include third-party advertising except in narrow cases with human review of creatives. Only enable on iOS if you do not list in the Kids Category, and check the current App Review Guidelines (1.3, 5.1.4) first.
- In the AdMob console: mark the app as **directed to children**, turn on **ad review center** blocking, block sensitive categories (dating, gambling, politics, religion, alcohol, weight loss, get-rich-quick, etc.), and allow **G-rated** content only.
- Google Play: enrol in the **Designed for Families** programme, use only Families Self-Certified ad SDKs (AdMob is one), and complete the Data safety + Target audience forms accurately.

**Honest trade-off:** kids' ad inventory pays very little (non-personalized, G-rated) and ads are the most common reason parents leave 1-star reviews on kids apps. Treat ads as a nudge toward Premium, not as the main income.

---

## 5. Child safety, privacy and compliance checklist
- **COPPA (US), GDPR-K / UK Age Appropriate Design Code, and local child-data laws where you launch**: collect the minimum. Accounts belong to the parent; the child profile stores only first name, age, gender, avatar.
- **Privacy policy** (required by both stores): what is collected (parent email, child first name/age, progress, crash logs), why, retention, deletion. Add a **Delete account and data** option in the parent zone (required by Google Play) — v1.1.
- **Voice practice:** `react-native-voice` uses the platform speech service, which may send audio to Apple/Google servers. Disclose it, ask the parent before the first use, and never store recordings. Prefer on-device recognition where available (v1.2).
- **Crashlytics:** no personal data in logs; consider turning off collection until the parent accepts the privacy notice.
- **Parental gate** (implemented component) before: purchases, restore, parent zone, external links, emails, ratings prompts, extra screen time.
- **No external links, chat, social sharing or user-generated content** in the kids area. Drawings stay on device unless a parent exports them.
- **Content review:** all images, audio and poems reviewed for age appropriateness; no brand characters or copyrighted songs without a licence (nursery rhymes in the public domain only, with your own recordings).
- **Store forms:** Play Console Target audience 3–8 and Data safety; App Store age rating 4+, Kids Category (if chosen) with the ads restrictions above, privacy nutrition labels.

---

## 6. Roadmap

### v1.1 — Finish the redesign and paywall (2–3 weeks)
1. Migrate every remaining screen to `src/components/kz` (order: exercises → Speak + pronunciation → Rewards → Onboarding/Auth → Canvas → Poems → User Guide).
2. Exercises use `AnswerTile` + `FeedbackSheet`; shared `QuizScreen` template for Numbers/Shapes/Animals/Mixed to remove duplicated logic.
3. Paywall gating (free vs premium content table above) with a `usePremium()` hook.
4. Delete account and data; privacy policy + terms screens behind the parental gate.
5. Replace remaining `console.log`s with a logger that is silent in release; add Crashlytics breadcrumbs for purchase and lesson events.
6. Painted illustrations: allow `media.canva.com` in Claude settings (or commission an illustrator) and swap `Kiddu` + place art for images (same component APIs).
7. Unit tests for `premiumSlice`, `withRetry`, `describePurchaseError`; smoke tests (Jest + React Native Testing Library) for Home and Premium.

### v1.2 — Engagement (4–6 weeks)
- Multiple child profiles per parent account (premium).
- Daily goal + gentle streaks (no penalty for missing a day).
- Parent weekly report (in-app, optional email).
- Phonics and letter tracing (draw the letter with guide arrows).
- Offline content packs (download audio/images once).
- On-device speech recognition, pronunciation scoring with kind feedback.
- More languages for content (Urdu, Arabic alphabets) — not only UI strings.

### v2.0 — Growth (quarter)
- Classroom / tutor plan with a web dashboard (Firebase Hosting + Next.js).
- Adaptive difficulty (spaced repetition per child).
- Seasonal story chapters on the map (new places unlock monthly for Premium).
- Tablet-optimised layouts and landscape mode.
- A/B tested pricing and onboarding paywall.

---

## 7. Error handling and progress — standards for every screen
- **Loading:** `LoadingState` (full screen) or a spinner inside the control; buttons show `loading` and block double taps.
- **Errors:** `ErrorState` with **Try again**; inline `InlineError` when cached data can still be shown. Messages come from `friendlyMessage()`: short, calm, no codes.
- **Network:** `withRetry(task, { retries, timeoutMs })` for Firestore/Cloudinary calls; `OfflineBanner` app-wide; never block play when offline.
- **Crashes:** `ErrorBoundary` at the root reports to Crashlytics and offers a retry.
- **Purchases:** every store outcome mapped to a message (§4.1); cancellation is silent; the user is never told they were charged unless the store confirmed it.
- **Progress:** lessons save after each answer (redux-persist), sync to Firestore when online.

## 8. QA checklist before release
- [ ] Fonts render on both platforms (Baloo 2 headings, Nunito body).
- [ ] Airplane mode: app opens, Home shows cached progress, offline banner appears, ads hidden, Premium shows a network error with retry.
- [ ] Purchase each plan with sandbox/test accounts; cancel; pending (Ask to Buy / slow card); restore on a second device; refund removes Premium.
- [ ] Parental gate cannot be passed by tapping randomly (wrong answer regenerates the question).
- [ ] Ads: only test ads in debug; never in lessons; hidden for Premium; AD_ID permission absent in the merged manifest (`./gradlew :app:processReleaseManifest`).
- [ ] VoiceOver / TalkBack: every icon-only button is labelled; quiz results are announced.
- [ ] Large text (accessibility font size) does not break buttons or cards.
- [ ] Crashlytics receives a test crash from a release build.

---

## 9. Firebase data fixes (update 4, 18 Dec 2026)
All Firestore access for profiles and rewards now goes through `src/services/firebase/db.js` (retries, timeouts, offline-safe writes).

| Problem | Effect | Fix |
|---|---|---|
| Sticker images and avatars saved to Firestore as local `require()` ids (numbers) | Ids change between builds/devices → broken sticker and avatar images after reinstall or on another phone | Store only `{ key, name }` / `gender`; resolve pictures locally (`hydrateSticker`, `avatarFor`). Old documents still load (matched by name). |
| `resetRewardsData` set reward lists to `''` | After logout, the next login crashed in rewards (`''.some is not a function`) | Reset to `[]`; reducers guard against non-arrays |
| Profile save used `.update()` | `not-found` error if the user document didn't exist; navigation happened before the save finished | `set(..., { merge: true })`, awaited, inline error + loading on Continue |
| Login searched `users` by email (collection query) | Fails with `permission-denied` under normal rules; users without a finished profile were stuck | Read `users/{uid}` directly; unfinished profiles go to Profile setup |
| Sign-up `set({ email })` | Overwrote any existing user data | `merge: true` |
| Offline writes awaited forever | Buttons spun indefinitely offline | Writes treated as queued after 8 s (Firestore syncs later) |

**Recommended Firestore rules** (each parent reads/writes only their own data):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

### 9.x Avatars (Dec 2026)
- The old boy/girl photo avatars are replaced by drawn animal "buddy" avatars (`src/components/kz/Avatar.js`: bear, cat, bunny, lion, frog).
- Only the key (e.g. `"lion"`) is stored in redux and in `users/{uid}.avatar`. Profiles without one fall back by gender (boy → lion, girl → cat, other → frog).
- Used on Profile, Home header, Settings profile card and the app bar.

### 9.y Emulator QA pass (18 Dec 2026)
Fixed while testing on the Pixel 8 emulator:
- Mixed quiz showed "Find the !" with no pictures: it waited for a Firestore write (and for the auth listener) before showing questions. Questions are now made locally; progress is saved in the background.
- Quiz "Continue" did nothing: the full-screen fireworks animation was swallowing taps (also in Numbers and Animals). Wrapped in a non-touchable layer.
- Redux stored `Animated.Value` objects (games/numbers/animals progress); these break after redux-persist rehydrates. Now plain numbers.
- Letter practice: Next was blocked forever after one picture failed to load; the "Oops" message carried over to the next word; the last word never marked the letter as done; redux was updated inside a state updater (React warning). All fixed.
- Poem player restarted the song on every progress tick (effect depended on a context object), so it never played; icons were missing glyphs. Rebuilt to the design.
- Speak boards: removed the fake 1-second loader and the duplicated name chips; tab bar now hides on inner screens.
- Rebuilt to the design: Home map, A–Z grid (locked letters), Speak hub, Draw (custom tool tray), Rewards empty state, User guide (5 steps), top bars.
Known: in debug builds the emulator process is sometimes killed with no app crash log (after hot reloads / Chrome-WebView updates). Check `adb logcat *:E` with no package filter if it happens on a real device.
- Shapes quiz: pictures are now drawn in code (10 shapes, no downloads); asks "Find the triangle!" with 4 choices. The old data repeated "kite" 5 times.
- One broken online picture no longer turns every picture into the placeholder (NetImage, per picture).
- Firebase v24: `snapshot.exists` is a function; the old property check was always true and crashed on new accounts. Fixed everywhere.
- Home/Settings no longer wipe the cached child profile with an unfinished one from Firestore.
- Screen Time is its own screen (Settings → Manage Screen Time).
- Tap "click" sound removed everywhere (soundAssets.click = null); it cut off the word sounds.
- Speak boards: Alphabets, Numbers (with counting dots) and Shapes now use drawn, on-theme pictures (components/kz/LearnArt.js); Shapes board adds Oval, Star, Heart, Diamond. Colors use the app's softer palette. Animals and Vehicles still use the downloaded pictures.
- Interests: grid fixed (tiles were touching, taps lagged) and picks are saved to the profile.
- Drawn pictures (components/kz/LearnPictures.js, SVG strings rendered with SvgXml): 22 animals, 14 vehicles, 9 song covers, all in the app palette. Used on the Animals and Vehicles boards, the Animals quiz, the songs list, the "Most loved" card, the spinning mini player and Now playing. Downloaded pictures remain only as a fallback for names without a drawing.
- Vehicles board: tapping a card now says the word (it played nothing before).
- Song name fixed: "Old Mcdonald" -> "Old MacDonald".
- Home map levels (plan §1): five places bottom → top — Number Forest (L1, numbers quiz) → Shape Beach (L2) → Animal Jungle (L3) → Letter Town (L4, A–Z) → Quiz Castle (L5, mixed quiz), each in its own coloured band. A place is finished when its quiz sticker is earned (Letter Town: all 26 letters). Finished = gold star; first unfinished = big glowing stop with Kiddu beside it; later places stay playable (dashed ring). Signs show progress (e.g. "Animal Jungle · 1/22"). The map opens scrolled to the current level and the "Up next" card follows it.
- Mixed quiz: 19 everyday objects drawn (ObjectPic) plus bus/car/jet/circle from the vehicle and shape sets. "Kites" renamed "Kite". Generator: tools/gen_learn_pictures.py.

## Update: games v2, stickers, premium (Dec 2026)

**Games engine** (`src/games/`)
- `ChoiceGame.js` runs every tap-the-answer game. A question and its answers are made together in one render, so nothing flickers; one answer advances once (button or 2.2 s timer, never both).
- Levels never end: 10 questions per level (Match It: 4 boards), each level harder (bigger numbers, more shapes, more choices, look-alike answers). Progress lives in `gameProgressSlice` (persisted).
- Every finished level gives the next sticker of that game's set (`games/stickers.js`, 25 stickers drawn in code by `StickerArt`).
- Games now: Numbers (count, what comes after/before), Shapes (find, sides), Animals (find, sounds, who can fly), Mixed quiz, **Match It** (draw lines word → picture, both sides shuffled; tap-tap also works), **Odd One Out**, **Listen & Find** (the word is spoken, pick the picture).
- Map has 8 stops: Echo Lake, Puzzle Hills and Match Meadow added at the top.

**Saved for the next version**: memory cards, letter tracing, jigsaw puzzles, colour mixing, spelling (drag letters), story time.

**Art**: animals redrawn as whole chibi animals (tools/gen_learn_pictures.py). Old sticker jpegs removed.

**Premium**: plan cards always show (preview plans while RevenueCat keys are missing), "Billed monthly / Save X%", parental gate, restore.

## Brand: Kiddu Island
- Display name **Kiddu Island** (Android `app_name`, iOS `CFBundleDisplayName`, app.json). The JS component is still registered as `KidduZone`, so nothing else breaks.
- Package / bundle id: **com.kidduisland.app** (Android `applicationId` + `namespace`, Kotlin sources moved to `com/kidduisland/app`; iOS `PRODUCT_BUNDLE_IDENTIFIER`).
- **To do (owner):** add an Android app `com.kidduisland.app` (and iOS `com.kidduisland.app`) in Firebase, then replace `android/app/google-services.json` and `ios/GoogleService-Info.plist`. The Android build fails until the json lists the new package. Also update the AdMob app and RevenueCat app for the new ids.
- App icon: adaptive icon (Kiddu cheering on sun rays + hill), all densities, plus `assets/brand/play_store_icon_512.png` and iOS 1024 icon.
- Splash: react-native-bootsplash set up (BootTheme, `RNBootSplash.init` in MainActivity), cream background with Kiddu and the name.

## Payments: Google Play Billing (replaces RevenueCat)
- `react-native-iap` 17 talks to Google Play directly. `PurchasesProvider` fetches the three subscriptions, buys the base plan, acknowledges the purchase (Google refunds unacknowledged purchases after 3 days), restores, and re-checks ownership on every launch.
- Prices on screen come from Google Play in the buyer's currency (PKR in Pakistan). The USD prices in `purchasesConfig.js` only show before the store answers.
- Play Console: create subscriptions `kiddu_premium_1m`, `kiddu_premium_3m`, `kiddu_premium_6m`, each with one auto-renewing base plan; set PKR prices by hand for Pakistan; upload a build to internal testing and add licence testers to try purchases.
- No server check of purchase tokens yet. Before scaling, verify tokens on a server (Play Developer API) or a Cloud Function.
- iOS: Premium shows plans but buying is off until App Store products are added.

- **Version 2:** Kid Activity Stats screen (per-game levels, accuracy, time per day). Its Settings menu entry is commented out in `menuContainer`; v1 shows the weekly card on Settings.
