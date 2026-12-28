/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'FlixPrime Help: Ordering, Logins & the TV Guide',
    metaDescription: 'FlixPrime getting started: how to order the best IPTV subscription, which Xtream, M3U or MAG login you get and how the EPG guide loads 50,000+ channels.',
    intro: 'What to do on day one, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or in the [order form](/order/). Either one opens WhatsApp with your choice already typed, so you only press send.',
          'A team member answers in the chat, confirms the price and the payment route, then switches your line on. This website never charges you itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal logins',
        body: [
          'You receive one of three login types. **Xtream Codes** means a server address plus a username and password. An **M3U link** is a playlist address accepted by most players. A **MAG portal** is a web address you enter in a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads channel groups, the TV guide and the VOD library together. An M3U link is the simple fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'How the EPG TV guide loads',
        body: [
          'EPG means electronic programme guide, the grid that lists what is on now and next for each channel. It is part of FlixPrime and shows up in every app able to read guide data.',
          'It can take a few minutes to fill after your first sign-in. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'FlixPrime plays inside separate player apps. The best one depends on your device, so the team names one that works well on your model at the moment.',
          'Install it and follow the [guide for your device](/installation/). The player can go on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as it was sent. It is case-sensitive, and a space on the end triggers an error. The first sync fetches the channel list and the guide, which takes a minute or two.',
          'Once it is done, star the channels you watch most so they sit at the top of your list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with those answers ready to send.',
          'The team replies with a trial login. It costs nothing, and you choose a plan only if you like what you see. Our [buying guide](/blog/iptv-buying-guide/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'FlixPrime IPTV Fixes: Freezing, Login & Guide Problems',
    metaDescription: 'FlixPrime troubleshooting for the best IPTV experience: fast fixes for freezing, a rejected login, a blank TV guide, a dead channel or a crashing app.',
    intro: 'Quick answers to the problems we meet most often. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause large downloads, game updates and other streams around the house.',
          'Also check that you are inside your plan’s screen count, since a phone or second TV left playing still counts. The [freezing guide](/blog/stop-iptv-freezing/) walks through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Retype the details by hand. Watch for capital letters, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide shows nothing',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that single channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [freezing steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'FlixPrime Billing Help: Renewals, Screens & Refunds',
    metaDescription: 'FlixPrime billing help for the best IPTV value: how renewals work, how to add a screen and the 5-day refund window. Plans from $35, no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this site stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot fix it within 5 days of purchase, you can ask for a refund. The terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Never post it online or pass it around: shared lines can be suspended, and extra viewers eat into your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
