# Habit Thodar (தொடர்)

**Small Habits. Continuous Growth.**

Habit Thodar is an offline-first Android habit-tracking application designed around **Thodar** (*தொடர்* — continuation and consistency), guided by **Thodar Buddy**, your blue-and-white notebook companion.

- **Official Website (GitHub Pages):** https://praveen95-cs.github.io/habit-thodar/
- **Latest Android APK (v1.0.0):** [Download `Habit.Thodar.apk`](https://github.com/Praveen95-cs/habit-thodar/releases/latest/download/Habit.Thodar.apk)
- **GitHub Releases:** https://github.com/Praveen95-cs/habit-thodar/releases

---

## Download & Install on Android

> **Note:** Android may request permission to install apps from unknown sources because `Habit.Thodar.apk` is distributed directly via GitHub Releases outside Google Play.

1. Download **`Habit.Thodar.apk`** (`v1.0.0`) from the [latest release download link](https://github.com/Praveen95-cs/habit-thodar/releases/latest/download/Habit.Thodar.apk).
2. Open the downloaded APK file on your Android device.
3. Allow installation from this source if Android requests permission.
4. Install and launch **Habit Thodar**.

---

## Key Application Capabilities

- **Daily & Weekly Habit Tracking:** Create custom habits with icons, accent colors, categories, daily or custom weekly targets (1–7 days/week), local reminders, and optional local proof photos.
- **Streak Booster & Streak Saver:** Track current and longest streaks with milestone achievements (`3`, `7`, `10`, `30`, `50`, and `100` days) and monthly Streak Saver protection—kept strictly separate from actual completion rates.
- **Money Saver:** Set manual savings goals in `INR`, `USD`, `EUR`, or `GBP` on daily, weekly, or monthly schedules and record contributions manually on your device (does not connect to bank accounts).
- **Bedtime Tracker:** Configure target bedtime, wake-up time, active weekdays, and wind-down reminders with overnight sleep duration calculation and weekly consistency tracking.
- **Insights & Yearly Calendar Heatmap:** Inspect `7D`, `30D`, `90D`, and `1Y` trends alongside a monthly calendar and 52-week heatmap calculated strictly from actual completions.
- **100% Offline & Portable Backups:** All habit data, proof photos, savings logs, and bedtime records stay locally on your device with no account required, plus portable ZIP backup export and restore.
- **Android Home-Screen Widgets:** Designed for Daily Habit, Money Saver, and Bedtime widgets in native Android builds.

---

## Repository Structure

```text
habit-thodar/
├── docs/                  # GitHub Pages static website build (served from main /docs)
│   ├── index.html
│   ├── privacy.html
│   ├── terms.html
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── .nojekyll
│   ├── assets/
│   ├── css/
│   └── js/
├── website/               # Static website source + Vercel configuration (vercel.json)
├── .gitignore
└── README.md
```

> APK binaries are hosted separately under **GitHub Releases** and are never committed to the Git tree (`*.apk` and `*.aab` are ignored in `.gitignore`).

---

## Website Deployment

### GitHub Pages (`docs/`)
1. Open **Settings → Pages** in `Praveen95-cs/habit-thodar`.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/docs`**, then click **Save**.

### Vercel (`website/`)
1. Import `Praveen95-cs/habit-thodar` in Vercel.
2. Set **Framework Preset** to `Other` and **Root Directory** to `website`.
3. Leave the build command empty and deploy.

---

## Legal

- [Privacy Policy](docs/privacy.html)
- [Terms and Conditions](docs/terms.html)
