export const faqCategories = [
  {
    id: 'basics',
    title: 'About FlixPrime',
    items: [
      { q: 'What exactly is FlixPrime?', a: 'FlixPrime is an IPTV subscription. Television arrives through your internet line and plays inside a player app on a Smart TV, streaming stick, phone or computer, with no dish and no cable box. A single login opens 50,000+ live channels and a library of 200,000+ VOD movies and series. Every device has its own [setup guide](/installation/).' },
      { q: 'Should I type FlixPrime or Flix Prime?', a: 'Either works. We write the name as one word, FlixPrime, but plenty of people search for Flix Prime, Flix Prime IPTV or FlixPrime IPTV, and all of those reach this site.' },
      { q: 'What does each plan include?', a: 'Every plan opens the complete line-up: 50,000+ live channels, 200,000+ VOD titles, 4K and Full HD streams and an on-screen TV guide. Plans only differ in length and in how many screens can play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a dish, an aerial or a set-top box?', a: 'No. You need a home internet line, a [supported device](/devices/), a free player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and connection before paying.' },
      { q: 'Where is FlixPrime meant to be used?', a: 'It is built for households in the USA, Canada and Europe, while the channel line-up itself comes from many countries. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Choose 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) lists the total for every plan and what it works out to per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is streaming at a given moment. You may install the app on as many devices as you want, and your plan sets how many can play at the same time.' },
      { q: 'Is the 2-screen plan better value than two single plans?', a: 'Yes. A 2-screen plan is priced 10% below two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message us](/contact/) with your current plan and the team explains how to add a screen or extend it.' },
      { q: 'Does the plan renew on its own?', a: 'No. No card details are stored on this site, so nothing is charged automatically. You renew when you decide to, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can run FlixPrime?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the details.' },
      { q: 'Which player app should I pick?', a: 'That depends on your device. When you order, the team names a player that works well on your model at the moment, and the [login types article](/support/getting-started/#login-types) explains what each kind of app expects.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works over any internet connection, at home or abroad, as long as you stay within your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in your WhatsApp chat.' },
      { q: 'Is installing it complicated?', a: 'No. Install a player, enter the login and let the list load. Each [install guide](/installation/) takes a few minutes, and the team can stay with you in the chat while you do it.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG comes with the service and appears in apps that support it, showing what is on now and what follows. The [EPG help article](/support/getting-started/#epg-guide) explains how to load it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Pick your plan on the [pricing page or order form](/order/) and the team confirms the payment options and switches your line on inside WhatsApp. This website never takes payments itself.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault stops you from watching and the team cannot solve it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) has the exact terms.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Count on roughly 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable beats Wi-Fi for steadiness, and the [freezing guide](/blog/stop-iptv-freezing/) walks through each check in order.' },
      { q: 'One channel will not open. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Around the clock. Real people answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Open live channels, read the TV guide and look at the picture on your own device and internet line. List the channels you care about in the form, and the [buying guide](/blog/iptv-buying-guide/) has more things worth testing.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is billed. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I trial it on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed under the box once the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of service on a single client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets the prices my clients pay?', a: 'You do. Charge what your market accepts, and use the [margin calculator](/reseller/#calculator) for a quick estimate.' },
  { q: 'How do I receive my panel?', a: 'Choose a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I try the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first contact. FlixPrime backs you, the reseller, on WhatsApp around the clock, and your clients can follow the public [install guides](/installation/).' },
];
