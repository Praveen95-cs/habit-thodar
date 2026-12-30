/* ==========================================================================
   HABIT THODAR — STRUCTURED DATA & INTERACTIVE DEMO MODELS
   ========================================================================== */

window.HABIT_THODAR_DATA = {
  /**
   * Release Configuration:
   * Set googlePlayUrl when published on Google Play, or directApkUrl once a signed
   * production APK is hosted. Leaving both null renders an honest "Coming Soon" state.
   */
  releaseConfig: {
    googlePlayUrl: null,
    directApkUrl: 'https://github.com/Praveen95-cs/habit-thodar/releases/latest/download/Habit.Thodar.apk',
    apkFilename: 'Habit.Thodar.apk',
    supportEmail: null,
    version: '1.0.0',
    platform: 'Android',
  },

  heroHabits: [
    {
      id: 'hero-1',
      name: 'Morning Walk (20m)',
      categoryIcon: 'assets/icons/categories/exercise.svg',
      meta: 'Daily • 12d streak • 7:00 AM',
      done: true,
    },
    {
      id: 'hero-2',
      name: 'Read 20 Pages',
      categoryIcon: 'assets/icons/categories/reading.svg',
      meta: 'Daily • 9d streak • Photo proof',
      done: true,
    },
    {
      id: 'hero-3',
      name: 'Practice Coding',
      categoryIcon: 'assets/icons/categories/coding.svg',
      meta: 'Weekly • 3/5 this week',
      done: false,
    },
  ],

  appScreens: [
    {
      id: 'home',
      badge: 'Screen 01',
      title: 'Home Dashboard',
      subtitle: 'Daily check-ins, Thodar Buddy & live ring',
      description:
        'Your calm daily command center with Thodar Buddy’s dynamic progress ring, current & longest streaks, Streak Booster/Saver shortcuts, filter chips, and one-tap habit check-ins.',
      renderHtml: () => `
        <div>
          <div class="scr-head">
            <span class="scr-title">Habit Thodar <span style="color:#1677FF" lang="ta">தொடர்</span></span>
            <span class="scr-pill">Good Morning</span>
          </div>
          <div class="scr-box scr-box-soft">
            <div class="scr-row">
              <div>
                <div style="font-weight:800;font-size:0.75rem;">Thodar Buddy</div>
                <div class="scr-muted">2 of 3 completed today</div>
              </div>
              <span class="scr-pill" style="background:#1677FF;color:#fff;">67%</span>
            </div>
          </div>
          <div class="scr-box">
            <div class="scr-row"><span>🔥 Current Streak</span><strong>12 days</strong></div>
            <div class="scr-row" style="margin-top:4px;"><span>🛡️ Streak Saver</span><strong>1 available</strong></div>
          </div>
          <div class="scr-box" style="background:#F0FDF4;border-color:#BBF7D0;">
            <div class="scr-row"><strong>Morning Walk</strong><span style="color:#16A34A;font-weight:800;">✓ Done</span></div>
          </div>
          <div class="scr-box">
            <div class="scr-row"><strong>Practice Coding</strong><span class="scr-muted">3/5 wk</span></div>
          </div>
        </div>
        <div class="scr-row" style="border-top:1px solid #E2E8F0;padding-top:6px;margin-top:6px;">
          <span style="color:#1677FF;font-weight:700;">Home</span>
          <span class="scr-muted">Habits</span>
          <span style="background:#1677FF;color:#fff;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-weight:800;">+</span>
          <span class="scr-muted">Calendar</span>
          <span class="scr-muted">Insights</span>
        </div>
      `,
    },
    {
      id: 'habits',
      badge: 'Screen 02',
      title: 'My Habits',
      subtitle: 'Search, filter & manage daily/weekly habits',
      description:
        'Browse all your daily and weekly habits with instant search, category chips, proof-photo badges, local reminder times, and per-habit current & best streak records.',
      renderHtml: () => `
        <div>
          <div class="scr-head">
            <span class="scr-title">My Habits</span>
            <span class="scr-pill">5 active</span>
          </div>
          <div class="scr-box" style="padding:6px 9px;">
            <span class="scr-muted">🔍 Search habits or categories...</span>
          </div>
          <div class="scr-chip-row">
            <span class="scr-chip active">All</span>
            <span class="scr-chip">Daily</span>
            <span class="scr-chip">Weekly</span>
            <span class="scr-chip">Health</span>
          </div>
          <div class="scr-box">
            <div class="scr-row"><strong>Morning Walk</strong><span class="scr-pill">12d streak</span></div>
            <div class="scr-muted">Fitness • Daily • 7:00 AM reminder</div>
          </div>
          <div class="scr-box">
            <div class="scr-row"><strong>Read 20 Pages</strong><span class="scr-pill">📷 Proof</span></div>
            <div class="scr-muted">Reading • Daily • Best 18d</div>
          </div>
          <div class="scr-box">
            <div class="scr-row"><strong>Deep Work Study</strong><span class="scr-pill">3/5 wk</span></div>
            <div class="scr-muted">Study • Weekly target</div>
          </div>
        </div>
        <div class="scr-muted" style="text-align:center;">Tap any habit for full history &amp; edit</div>
      `,
    },
    {
      id: 'create',
      badge: 'Screen 03',
      title: 'Create New Habit',
      subtitle: 'Standard, Money Saver & Bedtime modes',
      description:
        'Progressive creation flow supporting Standard Habits (daily or weekly targets), linked Money Saver goals, and Bedtime Tracker schedules with icon, color, proof, and local reminder controls.',
      renderHtml: () => `
        <div>
          <div class="scr-head">
            <span class="scr-title">New Habit</span>
            <span class="scr-pill">Save</span>
          </div>
          <div class="scr-chip-row">
            <span class="scr-chip active">Standard</span>
            <span class="scr-chip">Money Saver</span>
            <span class="scr-chip">Bedtime</span>
          </div>
          <div class="scr-box">
            <div class="scr-muted">Habit Name</div>
            <strong style="font-size:0.75rem;">Evening Reading</strong>
          </div>
          <div class="scr-box">
            <div class="scr-row"><span>Frequency</span><strong>Daily (7d/wk)</strong></div>
          </div>
          <div class="scr-box scr-box-soft">
            <div class="scr-row"><span>📷 Require Proof Photo</span><strong>Optional</strong></div>
            <div class="scr-row" style="margin-top:5px;"><span>🔔 Local Reminder</span><strong>8:30 PM</strong></div>
          </div>
          <div class="scr-row" style="margin-top:6px;">
            <span style="width:18px;height:18px;border-radius:50%;background:#1677FF;display:inline-block;"></span>
            <span style="width:18px;height:18px;border-radius:50%;background:#38BDF8;display:inline-block;"></span>
            <span style="width:18px;height:18px;border-radius:50%;background:#22C55E;display:inline-block;"></span>
            <span style="width:18px;height:18px;border-radius:50%;background:#F59E0B;display:inline-block;"></span>
            <span style="width:18px;height:18px;border-radius:50%;background:#0F172A;display:inline-block;"></span>
          </div>
        </div>
        <div style="background:#1677FF;color:#fff;text-align:center;padding:7px;border-radius:10px;font-size:0.72rem;font-weight:700;">Create Habit</div>
      `,
    },
    {
      id: 'calendar',
      badge: 'Screen 04',
      title: 'Calendar',
      subtitle: 'Monthly status, protected days & proof logs',
      description:
        'Visual monthly calendar distinguishing actual completed days (green), Streak Saver protected days (sky blue), missed days, and days with attached proof photos or Money/Bedtime entries.',
      renderHtml: () => {
        const states = [
          'done','done','done','miss','done','done','done',
          'done','prot','done','done','done','done','done',
          'done','done','done','done','miss','done','done',
          'done','done','done','done','done today','','',
        ];
        const cells = states
          .map((st, idx) => {
            if (!st) return '<div class="scr-cal-day" style="opacity:0.35">' + (idx + 1) + '</div>';
            return '<div class="scr-cal-day ' + st + '">' + (idx + 1) + '</div>';
          })
          .join('');
        return `
          <div>
            <div class="scr-head">
              <span class="scr-title">Calendar</span>
              <span class="scr-pill">All Habits</span>
            </div>
            <div class="scr-cal-grid">${cells}</div>
            <div class="scr-box scr-box-soft">
              <div class="scr-row"><strong>Selected Day</strong><span class="scr-pill">3/3 Done</span></div>
              <div class="scr-muted" style="margin-top:3px;">Green = Actual • Blue = Protected</div>
            </div>
          </div>
          <div class="scr-muted" style="text-align:center;">Includes 52-week Yearly Heatmap</div>
        `;
      },
    },
    {
      id: 'insights',
      badge: 'Screen 05',
      title: 'Insights & Analytics',
      subtitle: '7D, 30D, 90D & 1Y trends and rates',
      description:
        'Monitor actual completion rates (strictly excluding Streak Saver protected days), trend curves, habit-level consistency, Money Saver progress, and Bedtime weekly consistency.',
      renderHtml: () => `
        <div>
          <div class="scr-head">
            <span class="scr-title">Insights</span>
            <span class="scr-pill">30D</span>
          </div>
          <div class="scr-chip-row">
            <span class="scr-chip">7D</span>
            <span class="scr-chip active">30D</span>
            <span class="scr-chip">90D</span>
            <span class="scr-chip">1Y</span>
          </div>
          <div class="scr-box scr-box-soft">
            <div class="scr-row"><strong>Completion Rate</strong><strong style="color:#1677FF;">84%</strong></div>
            <div class="scr-bar"><span style="width:84%"></span></div>
            <div class="scr-muted" style="margin-top:4px;">Protected days excluded from rate</div>
          </div>
          <div class="scr-box">
            <div class="scr-row"><span>Money Saver Consistency</span><strong>6d streak</strong></div>
            <div class="scr-bar"><span style="width:64%;background:#22C55E;"></span></div>
          </div>
          <div class="scr-box">
            <div class="scr-row"><span>Bedtime On-Target</span><strong>86%</strong></div>
            <div class="scr-bar"><span style="width:86%;background:#38BDF8;"></span></div>
          </div>
        </div>
        <div class="scr-muted" style="text-align:center;">Calculated strictly from local records</div>
      `,
    },
  ],

  featureHabits: [
    {
      id: 'f1-walk',
      name: 'Morning Hydration & Stretch',
      category: 'Health',
      frequency: 'Daily',
      streak: '14d streak • Best 21d',
      reminder: '7:00 AM',
      proof: false,
      done: true,
      icon: 'assets/icons/categories/health.svg',
    },
    {
      id: 'f1-read',
      name: 'Read 20 Pages',
      category: 'Reading',
      frequency: 'Daily',
      streak: '9d streak • Best 18d',
      reminder: '9:00 PM',
      proof: true,
      done: true,
      icon: 'assets/icons/categories/reading.svg',
    },
    {
      id: 'f1-code',
      name: 'System Design Study',
      category: 'Learning',
      frequency: 'Weekly Target',
      streak: '4w streak • Best 6w',
      reminder: '7:30 PM',
      proof: false,
      done: false,
      icon: 'assets/icons/categories/learning.svg',
    },
  ],

  currencies: {
    INR: { symbol: '₹', target: 10000, initialSaved: 6400, step: 250, locale: 'en-IN' },
    USD: { symbol: '$', target: 500, initialSaved: 320, step: 25, locale: 'en-US' },
    EUR: { symbol: '€', target: 500, initialSaved: 320, step: 25, locale: 'en-IE' },
    GBP: { symbol: '£', target: 400, initialSaved: 256, step: 20, locale: 'en-GB' },
  },

  bedtimeStages: {
    wind_down: {
      badge: 'Wind-Down Time',
      title: 'Time to Unwind',
      countdown: '28m left',
      desc: 'Dim screens, wrap up tasks, and prepare for rest. Wind-down reminder fires 30m before target bedtime.',
    },
    approaching: {
      badge: 'Bedtime Approaching',
      title: 'Almost Bedtime',
      countdown: '8m left',
      desc: 'Finish your evening routine in the next few minutes to stay within your 30-minute on-target window.',
    },
    sleeping: {
      badge: 'Sleep Session Started',
      title: 'Restful Night Started',
      countdown: 'In progress',
      desc: 'Record your wake-up time tomorrow morning so Habit Thodar calculates overnight sleep duration cleanly.',
    },
    completed: {
      badge: 'Sleep Session Completed',
      title: 'Morning Logged!',
      countdown: '8h 0m logged',
      desc: 'Overnight routine recorded cleanly (10:30 PM → 6:30 AM) and added to your weekly consistency.',
    },
  },

  insightsWindows: {
    '7': {
      rate: '89%',
      count: '19',
      streak: '12d',
      line: 'M0 54 L53 46 L106 38 L159 42 L212 24 L265 28 L320 14',
      area: 'M0 54 L53 46 L106 38 L159 42 L212 24 L265 28 L320 14 L320 90 L0 90 Z',
    },
    '30': {
      rate: '84%',
      count: '76',
      streak: '18d',
      line: 'M0 68 L45 54 L90 58 L135 40 L180 44 L225 28 L270 22 L320 14',
      area: 'M0 68 L45 54 L90 58 L135 40 L180 44 L225 28 L270 22 L320 14 L320 90 L0 90 Z',
    },
    '90': {
      rate: '79%',
      count: '214',
      streak: '26d',
      line: 'M0 74 L45 64 L90 50 L135 56 L180 38 L225 34 L270 26 L320 20',
      area: 'M0 74 L45 64 L90 50 L135 56 L180 38 L225 34 L270 26 L320 20 L320 90 L0 90 Z',
    },
    '365': {
      rate: '81%',
      count: '892',
      streak: '42d',
      line: 'M0 78 L45 70 L90 60 L135 48 L180 50 L225 32 L270 24 L320 16',
      area: 'M0 78 L45 70 L90 60 L135 48 L180 50 L225 32 L270 24 L320 16 L320 90 L0 90 Z',
    },
  },

  mascotMoods: {
    default: {
      img: 'assets/mascot/default.png',
      quote: '“Small steps today build tomorrow’s streak!”',
    },
    happy: {
      img: 'assets/mascot/happy.png',
      quote: '“Great check-in! Every completed habit counts.”',
    },
    celebrating: {
      img: 'assets/mascot/celebrating.png',
      quote: '“Milestone unlocked! Look at that continuous growth!”',
    },
    motivational: {
      img: 'assets/mascot/motivational.png',
      quote: '“Keep going! Consistency beats perfection every time.”',
    },
    protected: {
      img: 'assets/mascot/protected.png',
      quote: '“Streak Saver shield active—your continuity stays safe!”',
    },
    sleepy: {
      img: 'assets/mascot/sleepy.png',
      quote: '“Wind-down time. Put screens aside and rest well.”',
    },
    champion: {
      img: 'assets/mascot/champion.png',
      quote: '“Champion consistency! Thodar Buddy is proud of you.”',
    },
  },

  faqItems: [
    {
      q: 'What is Habit Thodar?',
      a: 'Habit Thodar is an offline-first Android habit-tracking application designed to help you build consistent daily and weekly habits, celebrate streak milestones, track manual savings goals with Money Saver, follow a consistent sleep routine with Bedtime Tracker, and review long-term analytics—guided by your notebook companion, Thodar Buddy.',
    },
    {
      q: 'Is Habit Thodar free?',
      a: 'Habit Thodar is built as a personal, offline habit companion with no subscription paywalls or cloud accounts required.',
    },
    {
      q: 'Can I create my own habits?',
      a: 'Yes. You can create custom habits with your own habit name, category, icon, accent color, daily or weekly frequency, optional proof-photo requirement, and local reminder schedule. You can also link habits directly to a Money Saver goal or Bedtime routine.',
    },
    {
      q: 'Can I track weekly habits?',
      a: 'Yes. When creating or editing a habit, you can choose Weekly frequency and set any target between 1 and 7 check-ins per week. Habit Thodar tracks weekly progress bars and consecutive weekly goal streaks automatically.',
    },
    {
      q: 'How does Money Saver work?',
      a: 'Money Saver lets you create manual savings goals with a target amount, currency (INR, USD, EUR, or GBP), and a daily, weekly, or monthly schedule. You record contributions manually—with optional notes—to watch your saved balance, remaining target, and savings streak grow. It does not connect to any bank account.',
    },
    {
      q: 'How does Bedtime Tracker work?',
      a: 'You set your target bedtime, target wake-up time, active weekdays, and wind-down window (such as 30 minutes before bed). Habit Thodar displays live states—Wind-Down Time, Bedtime Approaching, Sleep Session Started, and Sleep Session Completed—and calculates overnight duration cleanly across midnight.',
    },
    {
      q: 'Does the application work offline?',
      a: 'Yes. Habit Thodar works 100% offline. Creating habits, checking in, attaching proof photos, logging Money Saver contributions, tracking bedtime, and viewing Insights & Calendar heatmaps all run directly on your device without an internet connection.',
    },
    {
      q: 'Are my personal habit records stored locally?',
      a: 'Yes. All habit records, check-ins, Streak Savers, Money Saver contributions, bedtime logs, and local proof photos are stored privately on your Android device—there are no user accounts or remote tracking servers.',
    },
    {
      q: 'Does Habit Thodar support Android home-screen widgets?',
      a: 'Habit Thodar includes three Android widget designs—Daily Habit Widget, Money Saver Widget, and Bedtime Widget—built with native Android widget support. Home-screen widgets become active when installed from a native Android APK or Google Play release build.',
    },
    {
      q: 'How can I back up my data?',
      a: 'You can export a complete portable ZIP backup file (including your structured habit data and local proof photos) directly from the Backup screen, and restore or merge a saved ZIP backup anytime you move to a new device.',
    },
  ],
};
