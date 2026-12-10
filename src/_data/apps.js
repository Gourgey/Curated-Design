const fs = require("fs");
const path = require("path");

// How-to guides, written as Markdown in src/_includes/apps/guides/<slug>.md
// and published at /apps/<slug>/guide/. Returns "" for an app with no guide.
function readGuide(slug) {
  const file = path.join(__dirname, "..", "_includes", "apps", "guides", `${slug}.md`);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
}

const lastUpdated = "29 April 2026";
const supportEmail = "info@curateddesign.studio";
const supportEmailUrl = `mailto:${supportEmail}`;

// concinnity's App Store listing, for iPhone, iPad and Mac.
const concinnityAppStoreUrl = "https://apps.apple.com/gb/app/id6814667351";
const concinnityAvailability = "Available for iPhone, iPad and Mac.";

const items = [
  // ProcureCore was released on the App Store on 2026-11-13. The "coming soon" and
  // "in development and releasing" wording has been replaced with "available now"
  // wording and a link to the listing (appStoreUrl below), on /apps/procurecore/,
  // /company-information/ and the /apps/ card. If the listing URL changes, update
  // it here, in apps/procurecore-summary.njk and in src/_data/legal.js.
  //
  // A fourth string was removed on 2026-08-13 (commit d5b5689): an unrendered
  // `platform` value that would have published an availability claim if this
  // entry's `information` array were ever emptied. `platform` remains a live
  // field for Curiosity Tracker — see app-pages.njk:57.
  {
    name: "ProcureCore",
    slug: "procurecore",
    // Mac window screenshots for the /apps/ showcase, shown as stacked windows
    // rather than phones; the first is shown front and centre.
    screenshotLayout: "desktop",
    screenshots: [
      { src: "/assets/images/app_screenshots/procurecore/01-dashboard.webp", alt: "ProcureCore dashboard with what needs action today and each project's budget by style" },
      { src: "/assets/images/app_screenshots/procurecore/02-projects.webp", alt: "ProcureCore projects view with photographed project cards" },
      { src: "/assets/images/app_screenshots/procurecore/04-product-library.webp", alt: "ProcureCore product library showing retail and trade prices and lead times" },
    ],
    eyebrow: "Procurement",
    description:
      "A calm procurement and studio collaboration workspace for interior designers, available across iPhone and Mac.",
    overview:
      "ProcureCore brings projects, clients, suppliers, products, placements, approvals, attachments, and reporting into one considered workspace for interior-design studios.",
    lastUpdated: "13 November 2026",
    pageLastUpdated: {
      privacy: "13 November 2026",
      terms: "29 September 2026",
      support: "29 September 2026",
      "data-processing": "13 November 2026",
    },
    information: [
      {
        label: "Platform",
        value: "iOS and macOS",
      },
      {
        label: "Account and sync",
        value: "A ProcureCore account with secure cloud synchronisation",
      },
      {
        label: "Collaboration",
        value: "Owner, admin, member, and read-only viewer roles",
      },
      {
        label: "Privacy",
        value: "No advertising or cross-app tracking",
      },
      {
        label: "Subscriptions",
        value: "Some features require an auto-renewing App Store subscription",
      },
      {
        label: "Support",
        value: supportEmail,
        url: supportEmailUrl,
      },
    ],
    highlights: [
      "Plan and track projects, clients, suppliers, products, placements, approvals, and procurement status.",
      "Keep images, project covers, studio branding, file attachments, notes, and reporting with the work they support.",
      "Collaborate across iPhone and Mac with permissions appropriate to each studio member.",
    ],
    summaryInclude: "apps/procurecore-summary.njk",
    appStoreUrl: "https://apps.apple.com/app/id6767230930",
    guide: readGuide("procurecore"),
    supportPages: ["guide", "privacy", "terms", "support", "data-processing"],
    pageTitles: {
      terms: "Terms of Use",
      "data-processing": "Data Processing Schedule",
    },
    // Schema.org SoftwareApplication fields for the app page's structured data.
    // Other spellings people may search for. Published only in structured
    // data and /llms.txt, so search engines and AI assistants treat them as
    // this app; the visible pages always use the App Store spelling (`name`).
    alternateNames: ["Procure Core"],
    applicationCategory: "BusinessApplication",
    operatingSystem: "iOS, macOS",
    // Shown as a visible FAQ on /apps/procurecore/ and mirrored as FAQPage
    // structured data. Do not add an availability answer here: "coming soon"
    // is launch-dependent copy (see the note at the top of this array).
    faqs: [
      {
        q: "What is ProcureCore?",
        a: "ProcureCore is a procurement and studio collaboration app for interior designers. It brings projects, clients, suppliers, products, placements, approvals, attachments, and reporting into one workspace across iPhone and Mac.",
      },
      {
        q: "Who is ProcureCore for?",
        a: "Interior-design studios and interior designers who specify furniture, lighting, finishes, and other products for client projects, and want one place to track each item from specification and client approval through to procurement status.",
      },
      {
        q: "Who makes ProcureCore?",
        a: "ProcureCore is made by Curated Design, a London interior design studio. It was developed alongside the studio's own design and procurement work.",
      },
      {
        q: "Can my whole studio use it?",
        a: "Yes. A studio workspace can have owners, admins, members, and read-only viewers, each with permissions appropriate to their role. Secure account-based cloud synchronisation keeps authorised studio members up to date across iPhone and Mac.",
      },
      {
        q: "Can I import products from supplier websites?",
        a: "Yes. ProcureCore can suggest a product's name, price, images, dimensions, and other details from a supplier website. Supplier websites vary, so review every suggested field before saving. The product library keeps retail and trade prices and lead times together.",
      },
      {
        q: "Does ProcureCore use AI?",
        a: "Only if you choose to. The Studio Pro AI assistant is optional. Client names, placement issue notes, and tracking references are excluded from it unless you turn on “Include client & notes”, which is off by default.",
      },
      {
        q: "How much does ProcureCore cost?",
        a: "There is a Free plan for up to 3 projects, 30 products, and 1 editor. Studio+ and Studio Pro are auto-renewing App Store subscriptions, monthly or annual, with higher limits, unlimited read-only viewers, and your studio name on exports; Studio Pro adds the AI assistant and includes a 7-day free trial. Apple shows the current price in the app before purchase.",
      },
      {
        q: "Does ProcureCore show adverts or track me?",
        a: "No. ProcureCore has no advertising or cross-app tracking.",
      },
    ],
    metaTitle: "ProcureCore — Procurement for Interior-Design Studios",
    metaDescription:
      "ProcureCore is a calm procurement and collaboration workspace for interior-design studios, with secure account-based sync across iPhone and Mac.",
    pageMeta: {
      guide: {
        title: "How to Use ProcureCore — Curated Design",
        description:
          "How to use ProcureCore: setting up a studio, adding products from a link, placing products, the Procurement Board, budgets, exports, team roles, plans, and the AI assistant.",
      },
      privacy: {
        title: "ProcureCore Privacy Policy — Curated Design",
        description:
          "How ProcureCore handles account, workspace, subscription, import, and optional AI information across its iOS, macOS, and cloud services.",
      },
      support: {
        title: "ProcureCore Support — Curated Design",
        description:
          "Help with ProcureCore accounts, studio access, cloud sync, product imports, attachments, subscriptions, AI, and account deletion.",
      },
      terms: {
        title: "ProcureCore Terms of Use — Curated Design",
        description:
          "Terms of Use for ProcureCore, covering accounts, studio workspaces, subscriptions, imported content, optional AI, and responsible professional use.",
      },
      "data-processing": {
        title: "ProcureCore Data Processing Schedule — Curated Design",
        description:
          "The data processing schedule forming part of the ProcureCore Terms of Use, covering roles, instructions, sub-processors, security, deletion, and international transfers.",
      },
    },
  },
  // The name is lowercase by design, including at the start of a sentence.
  // No App Store badge or link until there is a real listing URL: leave
  // appStoreUrl empty and the information list free of availability claims.
  {
    name: "concinnity",
    slug: "concinnity",
    // The name is always lower case, including where kickers are set in capitals.
    lowercaseName: true,
    // Phone screenshots, in App Store order: the first three are shown on the /apps/
    // showcase (the first front and centre) and all six on the app's own page.
    screenshots: [
      { src: "/assets/images/app_screenshots/concinnity/01-today-at-your-pace.webp", caption: "Know if your day really fits.", alt: "Today screen for Tuesday 6 October: 4h planned, 2h 30m free and 1h 30m of meetings, with the line At your pace: about 5h 30m, 1h free, above the day timeline." },
      { src: "/assets/images/app_screenshots/concinnity/02-capacity-at-your-pace.webp", caption: "Planned at the pace you actually work.", alt: "Day capacity sheet showing 5h 30m planned at your pace and 1h free, and that the plan is likely to take 1h 30m longer than planned." },
      { src: "/assets/images/app_screenshots/concinnity/03-plan-a-task-at-your-pace.webp", caption: "Realistic lengths, learned from you.", alt: "Plan a Task screen with a 30-minute dial and a suggestion of 40 minutes at your pace, because tasks typically take 38% longer than estimated across 8 tasks." },
      { src: "/assets/images/app_screenshots/concinnity/04-shut-down-estimates.webp", caption: "See how close your estimates came.", alt: "Shut Down screen showing two completed tasks that took 1h against 45m estimated, with the tasks done and those still open." },
      { src: "/assets/images/app_screenshots/concinnity/05-project-time.webp", caption: "Time for every project, ready to invoice.", alt: "Time tab of a project named Portland Place, with 3h 30m tracked this month across two tasks and an Export button." },
      { src: "/assets/images/app_screenshots/concinnity/06-focus.webp", caption: "Focus, and every minute counts.", alt: "Pomodoro focus timer with 21:48 remaining on the task Finish client presentation, one of its three steps ticked off." },
    ],
    macScreenshots: [
      { src: "/assets/images/app_screenshots/concinnity/01-today-at-your-pace-mac.webp", caption: "Know if your day really fits.", alt: "Mac: Today window with 4h planned, 2h 30m free and 1h 30m of meetings, the line At your pace: about 5h 30m, 1h free, the day timeline and a list of unplanned tasks." },
      { src: "/assets/images/app_screenshots/concinnity/03-plan-a-task-at-your-pace-mac.webp", caption: "Realistic lengths, learned from you.", alt: "Mac: Plan a Task window with a 30-minute dial and a suggestion of 40 minutes at your pace, because tasks typically take 38% longer than estimated across 8 tasks." },
      { src: "/assets/images/app_screenshots/concinnity/05-project-time-mac.webp", caption: "Time for every project, ready to invoice.", alt: "Mac: Time tab of a project named Portland Place, with 3h 30m tracked this month across two tasks and an Export button." },
    ],
    showScreenshotGallery: true,
    // Finished 1200x630 share image, used for og:image and twitter:image on this page and
    // on the guide, privacy and support pages.
    ogImage: "/assets/images/og/concinnity-og.jpg",
    ogImageAlt: "concinnity, with the tagline Plan at your real pace and For iPhone, iPad and Mac, next to an iPhone screenshot of the Today screen showing 4h planned and about 5h 30m at your pace.",
    ogImageOnAllPages: true,
    eyebrow: "Daily planning",
    headline: "Plan at your real pace",
    description:
      "A daily planner that learns how long your work really takes, and tells you whether your day fits.",
    overview:
      "Most planners assume your work will take exactly as long as you guess. It rarely does. concinnity is a daily planner that learns how long things actually take you, and plans your day with that.",
    platform: concinnityAvailability,
    lastUpdated: "10 December 2026",
    // The privacy policy did not change when the Mac version was released.
    pageLastUpdated: {
      privacy: "1 December 2026",
    },
    information: [
      {
        label: "Platform",
        value: concinnityAvailability,
      },
      {
        label: "Requires",
        value: "iOS or iPadOS 18, or macOS 15, or later",
      },
      {
        label: "Storage and sync",
        value: "Works offline and stores data on your device, with iCloud sync on by default",
      },
      {
        label: "Calendar",
        value: "Optional, with your permission",
      },
      {
        label: "Privacy",
        value: "No advertising, tracking, or third-party analytics",
      },
      {
        label: "Support",
        value: supportEmail,
        url: supportEmailUrl,
      },
    ],
    // Published as featureList structured data; each matches the summary copy.
    highlights: [
      "See whether the day really fits, with your plan checked against your calendar, working hours and pace.",
      "Get a suggested length for a task, based on how long similar work has taken you.",
      "See when a project is likely to be finished at your pace.",
      "Switch between tasks with Task Clocks, from the app, a Live Activity on iPhone or the Mac menu bar.",
      "See time per task and project, and export a timesheet as a CSV file.",
      "Shut Down the Day shows what you finished, what’s still open, and how close your estimates came.",
    ],
    summaryInclude: "apps/concinnity-summary.njk",
    appStoreUrl: concinnityAppStoreUrl,
    installUrl: concinnityAppStoreUrl,
    appStoreBadgeAtEnd: true,
    guide: readGuide("concinnity"),
    supportPages: ["guide", "privacy", "support"],
    applicationCategory: "ProductivityApplication",
    operatingSystem: "iOS 18 or later, iPadOS 18 or later, macOS 15 or later",
    faqs: [
      {
        q: "What is concinnity?",
        a: `concinnity is a daily planner that learns how long your tasks really take and shows whether your day fits. ${concinnityAvailability}`,
      },
      {
        q: "Who is concinnity for?",
        a: "People who plan their own working day and account for their time, such as freelancers, consultants, designers, developers and writers.",
      },
      {
        q: "How does concinnity learn my pace?",
        a: "It compares your estimates with the time you record, by tag, project and area. Time can come from the focus timer, Task Clocks, time you log by hand, or your answer to “How long did it take?” when you finish a task.",
      },
      {
        q: "How soon does it work?",
        a: "Pace features need at least five finished tasks with an estimate and recorded time. Until then, See an Example shows them on sample work, kept separate from your own data.",
      },
      {
        q: "Do I need an account?",
        a: "No.",
      },
      {
        q: "Does concinnity work offline?",
        a: "Yes. concinnity works offline and keeps your planner on your device. iCloud sync, on by default, keeps your devices up to date through your own private iCloud database. You can turn it off in Settings.",
      },
      {
        q: "Does concinnity connect to my calendar?",
        a: "Only if you allow it. With your permission, concinnity shows events from your calendars on its timeline next to your planned work, and it only creates or changes an event when you choose to.",
      },
      {
        q: "Can I see my plan without opening the app?",
        a: "Yes. concinnity offers widgets for the Home Screen and Lock Screen on iPhone and iPad. On iPhone, Live Activities cover focus sessions, Task Clocks and, if chosen in settings, the task planned now.",
      },
      {
        q: "Does concinnity track me?",
        a: "No. concinnity has no advertising, tracking, or third-party analytics, and Curated Design cannot see your planner content.",
      },
    ],
    metaTitle: "concinnity: Plan at Your Real Pace | Daily Planner for iPhone, iPad and Mac",
    metaDescription: `concinnity is a daily planner that learns how long your tasks really take and shows whether your day fits. Private, with no account, ads or tracking.`,
    pageMeta: {
      guide: {
        title: "How to Use concinnity — Curated Design",
        description:
          "How to use concinnity: planning at your pace, Task Clocks, projects and timesheets, focus sessions, calendars, reminders, and sync.",
      },
      privacy: {
        title: "concinnity Privacy Policy — Curated Design",
        description:
          "How concinnity handles your planner data: stored on your device and, unless you turn sync off, in your own private iCloud database, with no advertising, tracking, analytics, or Curated Design server.",
      },
      support: {
        title: "concinnity Support — Curated Design",
        description:
          "Help with concinnity: pace suggestions, clocks, calendar access, iCloud sync, notifications, widgets, Live Activities, and how to report a problem.",
      },
    },
  },
  // Written CuratedLedger: one word, capital C and L. iPhone and iPad only. It has no
  // in-app sync switch, widgets, Siri or Shortcuts, calendar access, or Mac version,
  // so none of concinnity's copy about those carries over. Released on the App Store
  // on 9 November 2026. The listing is the source for the wording below.
  {
    name: "CuratedLedger",
    slug: "curatedledger",
    // Phone screenshots, in App Store order: the first three are shown on the /apps/
    // showcase (the first front and centre) and all five on the app's own page.
    screenshots: [
      { src: "/assets/images/app_screenshots/curated_ledger/01-runway-iphone.jpg", caption: "How long would your money last?", alt: "Overview screen showing 7.4 months of cash if no further income arrives at the Normal cost level, and 9.8 months on Bare Bones." },
      { src: "/assets/images/app_screenshots/curated_ledger/02-only-money-iphone.jpg", caption: "Only money you have", alt: "Overview screen highlighting safe to spend: £12,830, from £22,650 available less £8,540 reserved and £1,280 owed, with a note that expected work isn't counted." },
      { src: "/assets/images/app_screenshots/curated_ledger/03-certainty-iphone.jpg", caption: "Plan by how certain the work is", alt: "Projections screen with a 12-month projected balance chart and the lowest point in the period." },
      { src: "/assets/images/app_screenshots/curated_ledger/04-rough-totals-iphone.jpg", caption: "Rough totals, not every coffee", alt: "Check-in screen with weekly and monthly tabs, an estimates versus actual link, and current account and savings balances." },
      { src: "/assets/images/app_screenshots/curated_ledger/05-money-iphone.jpg", caption: "Every figure explained", alt: "Money screen showing £22,650 available now and recurring expenses of £2,691 a month, listed item by item." },
    ],
    ipadScreenshots: [
      { src: "/assets/images/app_screenshots/curated_ledger/01-runway-ipad.jpg", caption: "How long would your money last?", alt: "iPad: Overview screen showing 7.4 months of cash if no further income arrives at the Normal cost level, and 9.8 months on Bare Bones." },
      { src: "/assets/images/app_screenshots/curated_ledger/02-only-money-ipad.jpg", caption: "Only money you have", alt: "iPad: Overview screen highlighting safe to spend: £12,830, from £22,650 available less £8,540 reserved and £1,280 owed, with a note that expected work isn't counted." },
      { src: "/assets/images/app_screenshots/curated_ledger/03-certainty-ipad.jpg", caption: "Plan by how certain the work is", alt: "iPad: Projections screen with a 12-month projected balance chart and the lowest point in the period." },
      { src: "/assets/images/app_screenshots/curated_ledger/04-rough-totals-ipad.jpg", caption: "Rough totals, not every coffee", alt: "iPad: Check-in screen with weekly and monthly tabs, an estimates versus actual link, and current account and savings balances." },
      { src: "/assets/images/app_screenshots/curated_ledger/05-money-ipad.jpg", caption: "Every figure explained", alt: "iPad: Money screen showing £22,650 available now and recurring expenses of £2,691 a month, listed item by item." },
    ],
    eyebrow: "Cash-flow planning",
    description:
      "How long your money would last. Cash-flow planning for income that comes in lumps, worked out from the cash you already have and never from money you are still waiting to be paid.",
    overview:
      "If work dried up tomorrow, how long would your money last? CuratedLedger answers from the cash you already have, never from money you're still waiting to be paid.",
    lastUpdated: "13 November 2026",
    installUrl: "https://apps.apple.com/gb/app/id6814667809",
    showScreenshotGallery: true,
    // Finished 1200x630 share image, used for og:image and twitter:image on this page only.
    ogImage: "/assets/images/og/curatedledger-og.jpg",
    ogImageAlt: "CuratedLedger, with the tagline How long your money would last, next to an iPhone screenshot showing 7.4 months of cash if no further income arrives.",
    information: [
      {
        label: "Platform",
        value: "iPhone and iPad, in pounds sterling",
      },
      {
        label: "App Store",
        value: "Download on the App Store",
        url: "https://apps.apple.com/gb/app/id6814667809",
      },
      {
        label: "Storage and sync",
        value: "Stores data on your device, with iCloud sync through your private iCloud database",
      },
      {
        label: "Statement import",
        value: "Optional; CSV files are read on your device",
      },
      {
        label: "Privacy",
        value: "No bank connection, no account, no advertising, no tracking, and no analytics",
      },
      {
        label: "Support",
        value: supportEmail,
        url: supportEmailUrl,
      },
    ],
    highlights: [
      "See how many months your cash would last if no more income arrived, with leaner and more comfortable versions of your costs.",
      "Work out what is free to spend today from cash you already hold, after tax, bills due in the next 30 days, debts and a buffer you choose. An unpaid invoice never makes the number look better.",
      "Plan the next 12 months by how certain the work is: confirmed only, what you expect, or including work you are still pitching for, with the lowest balance point in each case.",
    ],
    summaryInclude: "apps/curatedledger-summary.njk",
    appStoreUrl: "https://apps.apple.com/gb/app/id6814667809",
    guide: readGuide("curatedledger"),
    supportPages: ["guide", "privacy", "support"],
    alternateNames: ["Curated Ledger"],
    applicationCategory: "FinanceApplication",
    operatingSystem: "iOS, iPadOS",
    faqs: [
      {
        q: "What is CuratedLedger?",
        a: "CuratedLedger is cash-flow planning for iPhone and iPad, for people whose income comes in lumps rather than a monthly salary. It shows how long your money would last if work stopped, using only the cash you already have.",
      },
      {
        q: "Who is CuratedLedger for?",
        a: "People whose income comes in lumps rather than a monthly salary, and who want to know how long their money would last if no more income arrived.",
      },
      {
        q: "Does it count money I am still waiting to be paid?",
        a: "No. What is free to spend today is worked out from cash you already hold, after tax, bills due in the next 30 days, debts and a buffer you choose. An unpaid invoice never makes the number look better.",
      },
      {
        q: "How does CuratedLedger plan future income?",
        a: "By how certain it is: confirmed, expected or speculative. You can view the next 12 months on confirmed work only, on what you expect, or including work you are still pitching for, with the lowest balance point in each case. What you enter about the future never changes what you can spend today.",
      },
      {
        q: "Can I import bank statements?",
        a: "Yes, optionally. Choose a CSV statement from your bank or card provider and CuratedLedger reads it on your device. It is never uploaded to Curated Design.",
      },
      {
        q: "Is CuratedLedger financial advice?",
        a: "No. CuratedLedger is a planning tool. Its figures are estimates based on what you enter.",
      },
      {
        q: "Who can see my financial information?",
        a: "Only you. CuratedLedger has no bank connection, no account, no advertising, no tracking and no analytics, and only exports you start yourself leave your device. It keeps your ledger on your device and syncs through your own private iCloud database, and Curated Design cannot see your financial information.",
      },
    ],
    metaTitle: "CuratedLedger — How Long Your Money Would Last | iPhone and iPad",
    metaDescription:
      "How long would your money last if work stopped? CuratedLedger plans from the cash you already have, never from money you are owed. For iPhone and iPad. No bank connection.",
    pageLastUpdated: {
      guide: "25 September 2026",
      privacy: "25 September 2026",
      support: "25 September 2026",
    },
    pageMeta: {
      guide: {
        title: "How to Use CuratedLedger — Curated Design",
        description:
          "How to use CuratedLedger: income and costs, how long your money would last, projections, weekly check-ins, importing statements, profiles, and exports.",
      },
      privacy: {
        title: "CuratedLedger Privacy Policy — Curated Design",
        description:
          "How CuratedLedger handles your financial information: stored on your device, synced through your private iCloud database, statements read on your device, with no advertising, tracking, analytics, or Curated Design server.",
      },
      support: {
        title: "CuratedLedger Support — Curated Design",
        description:
          "Help with CuratedLedger: getting started, importing statements, iCloud sync, check-in reminders, exports, and how to report a problem.",
      },
    },
  },
  // iPhone and iPad only. Apple Health access is read-only (workouts) and off until the
  // user connects it; the privacy policy's Apple Health section is checked by App Review.
  // No App Store badge or link until there is a real listing URL.
  {
    name: "Mythos Log",
    slug: "mythos-log",
    // Phone screenshots for the /apps/ showcase; the first is shown front and centre.
    screenshots: [
      { src: "/assets/images/app_screenshots/mythos_log/01-dashboard.webp", alt: "Mythos Log dashboard with skill rings for creativity, focus, strength and more" },
      { src: "/assets/images/app_screenshots/mythos_log/04-weekly-review.webp", alt: "Mythos Log weekly review" },
      { src: "/assets/images/app_screenshots/mythos_log/02-skill-strength.webp", alt: "Mythos Log strength skill detail" },
    ],
    eyebrow: "Self-improvement",
    description:
      "A self-improvement app that treats real habits like character training: log effort, build stats, and let a weekly review decide what levels up.",
    overview:
      "Mythos Log treats real habits like stat training. Each skill has a baseline, extra effort becomes charges, and a weekly review is where progress, stagnation, decay and level-ups are resolved.",
    lastUpdated: "25 September 2026",
    information: [
      {
        label: "Support email",
        value: supportEmail,
        url: supportEmailUrl,
      },
      {
        label: "Platform",
        value: "Available on iPhone and iPad (iOS 17 or later)",
      },
      {
        label: "Sync",
        value: "iCloud sync via Apple CloudKit when iCloud is available",
      },
      {
        label: "Health",
        value: "Optional workout import from Apple Health",
      },
      {
        label: "Privacy",
        value: "No ads, no tracking, no analytics",
      },
    ],
    appStoreUrl: "",
    guide: readGuide("mythos-log"),
    supportPages: ["guide", "privacy", "support", "terms"],
    alternateNames: ["MythosLog"],
    applicationCategory: "HealthApplication",
    operatingSystem: "iOS 17 or later, iPadOS",
    faqs: [
      {
        q: "What is Mythos Log?",
        a: "Mythos Log is a self-improvement app for iPhone and iPad that treats real habits like character training. You log effort against skills such as creativity, focus, and strength, build stats over time, and a weekly review decides what levels up.",
      },
      {
        q: "Who is Mythos Log for?",
        a: "People building habits who enjoy the structure of a role-playing game, with stats and levels, but want progress to come from real effort rather than streaks alone.",
      },
      {
        q: "How does levelling up work?",
        a: "Each skill has a baseline, and extra effort becomes charges. Once a week, the Weekly Review resolves progress, stagnation, decay, and level-ups.",
      },
      {
        q: "Does Mythos Log work with Apple Health?",
        a: "Optionally. Turn on workout import in the app's settings and eligible Strength and Cardio workouts are read from Apple Health. Mythos Log does not delete anything from Apple Health.",
      },
      {
        q: "Which devices does Mythos Log run on?",
        a: "iPhone and iPad running iOS 17 or later. Signing in to the same iCloud account on both keeps them in sync, and Export saves your data to a file you choose.",
      },
      {
        q: "Does Mythos Log track me?",
        a: "No. Mythos Log has no ads, no tracking, and no analytics.",
      },
    ],
    metaTitle: "Mythos Log — Curated Design",
    metaDescription:
      "Mythos Log is a self-improvement app for iPhone and iPad that treats real habits like character training, with weekly reviews that decide what levels up. No ads, no tracking, no analytics.",
    pageMeta: {
      guide: {
        title: "How to Use Mythos Log — Curated Design",
        description:
          "How to use Mythos Log: skills, habits and baselines, logging activity, Charge and ranks, the weekly review, goals, and Apple Health.",
      },
      privacy: {
        title: "Mythos Log Privacy Policy — Curated Design",
        description:
          "How Mythos Log handles your data: stored on your device, synced through your private iCloud database, optional read-only workout import from Apple Health, and no ads, tracking, analytics, or Curated Design server.",
      },
      support: {
        title: "Mythos Log Support — Curated Design",
        description:
          "Help with Mythos Log: weekly reviews, connecting Apple Health, workout import, iCloud sync between iPhone and iPad, exporting and deleting data.",
      },
      terms: {
        title: "Mythos Log Terms — Curated Design",
        description:
          "Terms of use for Mythos Log, a self-improvement app from Curated Design — your responsibilities, health and fitness notice, app availability, and support contact details.",
      },
    },
  },
  {
    name: "Curiosity Tracker",
    slug: "curiosity-tracker",
    // Phone screenshots, in App Store order: the first three are shown on the /apps/
    // showcase (the first front and centre) and all five on the app's own page.
    // Captions are suggestions from the app's own notes, not text on the App Store listing.
    screenshots: [
      { src: "/assets/images/app_screenshots/curiosity_tracker/01-home.jpg", caption: "Your curiosities at a glance", alt: "Home screen with an overview of total curiosities, those logged this week and those to revisit today, and a weekly research goal." },
      { src: "/assets/images/app_screenshots/curiosity_tracker/02-new-curiosity.jpg", caption: "Capture a question in seconds", alt: "New Curiosity form with a question field, Open, Exploring and Answered status options, tags with a Suggest Tags button, and notes." },
      { src: "/assets/images/app_screenshots/curiosity_tracker/03-library.jpg", caption: "Search and filter your library", alt: "Library of saved curiosities with a search field and status filter, listing questions such as one about milk kefir and water kefir." },
      { src: "/assets/images/app_screenshots/curiosity_tracker/04-detail.jpg", caption: "Keep notes, links and tags together", alt: "A single curiosity showing its status, why it matters, a source webpage, a tag and a timeline of dates." },
      { src: "/assets/images/app_screenshots/curiosity_tracker/05-resurface.jpg", caption: "Ideas return when you're ready", alt: "Resurface screen with a Start Here curiosity, options to push it to next week, and curiosities to revisit today, tomorrow and next week." },
    ],
    showScreenshotGallery: true,
    // Finished 1200x630 share image, used for og:image and twitter:image on this page only.
    ogImage: "/assets/images/og/curiosity-tracker-og.jpg",
    ogImageAlt: "Curiosity Tracker, with the tagline Capture and revisit questions, next to an iPhone screenshot of the Resurface screen showing curiosities ready for another look.",
    eyebrow: "Personal research",
    description:
      "Capture the questions and ideas you want to come back to, and have them resurface when you are ready. Free for iPhone and iPad.",
    overview:
      "Curiosity Tracker helps you capture the questions, ideas, links and topics you want to come back to. Save them the moment they come to you, and they resurface when you are ready for another look.",
    // Released on the App Store on 8 October 2026 (version 1.0).
    lastUpdated: "13 November 2026",
    // The app name was changed from CuriosityTracker to Curiosity Tracker in the guide,
    // support, privacy policy and terms on this date.
    pageLastUpdated: {
      guide: "13 November 2026",
      support: "13 November 2026",
      privacy: "13 November 2026",
      terms: "13 November 2026",
    },
    installUrl: "https://apps.apple.com/app/curiosity-tracker/id6764550299",
    price: "0",
    information: [
      {
        label: "Platform",
        value: "iPhone and iPad, requires iOS 26.2 or iPadOS 26.2 or later",
      },
      {
        label: "App Store",
        value: "Download on the App Store",
        url: "https://apps.apple.com/app/curiosity-tracker/id6764550299",
      },
      {
        label: "Price",
        value: "Free",
      },
      {
        label: "Storage and sync",
        value: "Stored on your device and synced through your own private iCloud",
      },
      {
        label: "Privacy",
        value: "No accounts, ads, tracking or third-party analytics",
      },
      {
        label: "Support",
        value: supportEmail,
        url: supportEmailUrl,
      },
    ],
    highlights: [
      "Capture a question, idea, link or PDF the moment it comes to you, including by Siri and Shortcuts.",
      "Older curiosities come back when they are ready for another look, or you can push an idea back to next week.",
      "Quiet and private: no account, and your curiosities live on your device and in your own iCloud.",
    ],
    summaryInclude: "apps/curiosity-tracker-summary.njk",
    appStoreUrl: "https://apps.apple.com/app/curiosity-tracker/id6764550299",
    guide: readGuide("curiosity-tracker"),
    supportPages: ["guide", "privacy", "support", "terms"],
    alternateNames: ["CuriosityTracker"],
    applicationCategory: "ReferenceApplication",
    operatingSystem: "iOS, iPadOS",
    faqs: [
      {
        q: "What is Curiosity Tracker?",
        a: "Curiosity Tracker is a personal app for iPhone and iPad that helps you capture the questions, ideas, links and topics you want to come back to, and resurfaces them when you are ready.",
      },
      {
        q: "Who is Curiosity Tracker for?",
        a: "Curious people, students, researchers, and lifelong learners who collect questions and ideas and want them to come back at the right moment instead of getting lost in notes.",
      },
      {
        q: "What can I save?",
        a: "Questions, notes, links, webpages, PDFs, tags and statuses. You can share webpages, text and PDFs in from Safari, Files and other apps, and add curiosities with Siri and Shortcuts. The library can be searched and filtered by status.",
      },
      {
        q: "Does Curiosity Tracker sync?",
        a: "Yes. Your curiosities, links and PDFs sync across your devices through your own private iCloud when you are signed in to iCloud. If iCloud is not available, the app keeps saving on your device and tells you.",
      },
      {
        q: "Does Curiosity Tracker track me?",
        a: "No. Curiosity Tracker has no accounts, ads, tracking or third-party analytics, and your content is stored on your device and in your iCloud, never on our servers.",
      },
      {
        q: "Is Curiosity Tracker free?",
        a: "Yes. It is free, with no in-app purchases or subscription.",
      },
    ],
    metaTitle: "Curiosity Tracker — Capture and Revisit Questions | iPhone and iPad",
    metaDescription:
      "Curiosity Tracker helps you capture questions, ideas, links and topics, and brings them back when you are ready. Free for iPhone and iPad. No accounts, ads or tracking.",
    pageMeta: {
      guide: {
        title: "How to Use Curiosity Tracker — Curated Design",
        description:
          "How to use Curiosity Tracker: adding curiosities, statuses, saving from other apps, Resurface, Insights, and research goals.",
      },
      privacy: {
        title: "Curiosity Tracker Privacy Policy — Curated Design",
        description:
          "How Curiosity Tracker handles your data. Content is stored locally on your device, and — when iCloud is enabled — synced through your own private iCloud database. Curated Design does not operate a server that receives or stores your content.",
      },
      support: {
        title: "Curiosity Tracker Support — Curated Design",
        description:
          "Help with Curiosity Tracker: iCloud sync, PDFs, notifications, deleting data, and contact details for Curated Design.",
      },
      terms: {
        title: "Curiosity Tracker Terms — Curated Design",
        description:
          "Terms of use for Curiosity Tracker, a personal organisation tool from Curated Design — your responsibilities, app availability, and support contact details.",
      },
    },
  },
  // iPhone only. No account, server, sync, adverts or analytics. Parking rules are
  // downloaded as data files from a static host (currently GitHub Pages), which the
  // privacy policy names: update that paragraph first if the host ever changes, or if
  // the app starts sending anything else off the device.
  // No screenshots yet, so the /apps/ showcase shows the logo instead. No App Store
  // badge or link until there is a real listing URL.
  {
    name: "Locis",
    slug: "locis",
    logo: "/assets/images/app_logos/locis.svg",
    eyebrow: "Parking",
    description:
      "A free iPhone app that shows whether you can legally park on a UK kerb for your whole stay, using open government data.",
    overview:
      "Locis shows where you can legally park for the whole of your stay. Choose when you will arrive and leave, and the kerbs around your destination are coloured by what the published traffic orders allow: free, paid, permit holders, reserved bays, or not allowed. It is guidance, not a guarantee, and it does not show whether a space is free.",
    lastUpdated: "2 October 2026",
    information: [
      {
        label: "Support",
        value: supportEmail,
        url: supportEmailUrl,
      },
      {
        label: "Platform",
        value: "iPhone (iOS 18 or later)",
      },
      {
        label: "Price",
        value: "Free",
      },
      {
        label: "Coverage",
        value:
          "UK, starting with London. Depends on which councils have published their traffic orders",
      },
      {
        label: "Data",
        value:
          "Department for Transport D-TRO service. Contains public sector information licensed under the Open Government Licence v3.0",
      },
      {
        label: "Privacy",
        value: "No account, adverts, tracking or analytics",
      },
    ],
    // Closing section on the app page and the support page.
    notice:
      "Parking information is provided as guidance. Always check local signs, road markings and temporary restrictions before parking. Curated Design cannot accept responsibility for penalty charges.",
    appStoreUrl: "",
    supportPages: ["privacy", "support"],
    applicationCategory: "TravelApplication",
    operatingSystem: "iOS 18 or later",
    price: "0",
    faqs: [
      {
        q: "What is Locis?",
        a: "Locis is a free iPhone app that shows whether you can legally park on a UK kerb for the whole of your stay, using traffic orders that councils publish through the Department for Transport.",
      },
      {
        q: "How does Locis work?",
        a: "Choose when you will arrive and leave, and the kerbs around your destination are coloured by what the published traffic orders allow for that whole period: free, paid, permit holders, reserved bays, or not allowed.",
      },
      {
        q: "Where does Locis work?",
        a: "In the UK, starting with London. Coverage depends on which councils have published their traffic orders. No coloured line never means parking is unrestricted.",
      },
      {
        q: "Does Locis show free parking spaces?",
        a: "No. Locis shows what the rules allow on each kerb, not whether a space is currently empty.",
      },
      {
        q: "Can I rely on Locis instead of the signs?",
        a: "No. Locis is guidance, not a guarantee. Published data can be incomplete, out of date, or wrong, and temporary restrictions may not be included. Always check local signs and road markings before parking.",
      },
      {
        q: "Is Locis free?",
        a: "Yes. Locis is free, with no adverts, tracking, or analytics, and no account to set up. Your settings and saved parking data stay on your device.",
      },
    ],
    metaTitle: "Locis — Curated Design",
    metaDescription:
      "Locis is a free iPhone app that shows whether you can legally park on a UK kerb for your whole stay, using open government data. No account, adverts, tracking or analytics.",
    pageMeta: {
      privacy: {
        title: "Locis Privacy Policy — Curated Design",
        description:
          "How Locis handles your information: no accounts, no personal information collected, and your location, searches, chosen times and settings are not sent to Curated Design.",
      },
      support: {
        title: "Locis Support — Curated Design",
        description:
          "Help with Locis: missing or grey kerb lines, amber lines, missing prices, location access, deleting data, and contact details for Curated Design.",
      },
    },
  },
];

const defaultSupportPages = ["privacy", "support", "terms"];

const titleByKind = {
  guide: "How to Use",
  privacy: "Privacy Policy",
  support: "Support",
  terms: "Terms",
};

module.exports = {
  lastUpdated,
  supportEmail,
  supportEmailUrl,
  items,
  pages: items.flatMap((app) =>
    (app.supportPages || defaultSupportPages).map((kind) => ({
      kind,
      app,
      title: (app.pageTitles && app.pageTitles[kind]) || titleByKind[kind] || kind,
      meta: (app.pageMeta && app.pageMeta[kind]) || null,
      pageLastUpdated: (app.pageLastUpdated && app.pageLastUpdated[kind]) || null,
    })),
  ),
};
