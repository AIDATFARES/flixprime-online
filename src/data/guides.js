import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the FlixPrime team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your FlixPrime login',
  body: 'Enter the [login type](/support/getting-started/#login-types) the team sent you: Xtream Codes (server address, username and password) or an M3U link. Go slowly, because logins are case-sensitive and a stray space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then save favourites',
  body: 'On first sign-in the app downloads your channel list and TV guide, which can take a minute or two. When it finishes, open a group, play a channel and star the ones you will watch often.',
};

const sharedRequirements = [
  'An active FlixPrime plan or free trial, and the login the team sent you in WhatsApp',
  'A stable internet line (on a TV a network cable is steadier than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details by hand rather than pasting. Look for capital letters and for a zero typed as the letter O, and check the server address starts with “http://” and ends with its port number. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels pause or stutter',
    a: 'Restart the device and the router, use a cable where you can, and stop heavy downloads on the same network. Also confirm you are within the screen count of [your plan](/pricing/). The [freezing guide](/blog/stop-iptv-freezing/) lists every check in order.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns any TV with an HDMI port into a FlixPrime screen. You download one player from the Amazon Appstore, type your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV linked to an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen, move to Find and choose Search. Alternatively hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait for the button to read Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Open Settings → Applications → Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A nearly full stick is the usual reason, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield fetch their players from Google Play. After you log in, FlixPrime behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in with a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, launch the Play Store from the row of apps.' },
      { title: 'Install the player', body: 'Search for the player the team recommended (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its first screen', a: 'Go to Settings → Apps, choose the player and clear its cache and data. Restart through Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have an app store with several IPTV players. Some let you type the FlixPrime login on the TV, while others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and linked to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier icon to find the player the team named.' },
      { title: 'Install, then open', body: 'Choose Install and then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your FlixPrime M3U link or Xtream details. Other apps accept the login directly on the TV. You can also pass the code to the [FlixPrime team](/contact/) and we will check it for you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues change with country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and fetch apps from the LG Content Store. Install a player there and FlixPrime plays on the TV without an extra box. The steps mirror those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Go to the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player the team suggested, choose Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or log in', body: 'If the app shows a MAC address or device key, register it on the player’s website along with your FlixPrime playlist. Otherwise enter the login on the TV itself.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Live sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and connect a network cable if possible. The [freezing guide](/blog/stop-iptv-freezing/) explains why a wire is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, FlixPrime runs inside an App Store player that you control with the Siri Remote, a neat living-room setup. Guides for other devices live in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen open the App Store and pick Search.' },
      { title: 'Download the player', body: 'Find the player the team suggested, select Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it repeats.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads FlixPrime from a portal that identifies the box by its MAC address. The team links your box to your plan and sends a [portal address](/support/getting-started/#login-types) to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address from the sticker under the box (it normally begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to FlixPrime [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Call Portal 1 “FlixPrime”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Pick Restart portal, or unplug the box for ten seconds. The FlixPrime channel list loads as it starts up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, FlixPrime goes where you go on iPhone and iPad: the kitchen, the garden or a hotel room abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player the team suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Playback stops on mobile data', a: 'Go to Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, and the [freezing guide](/blog/stop-iptv-freezing/) has tips to cut usage.' },
    ],
  },
  android: {
    intro: 'Google Play carries plenty of IPTV players for Android phones and tablets, so FlixPrime follows you anywhere with a [steady connection](/blog/stop-iptv-freezing/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player the team recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback ends when the screen switches off', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or open the playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player the team suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, press Ctrl + L to list the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch FlixPrime in a native player from the Mac App Store or open the playlist in VLC, just as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player the team recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your FlixPrime login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, open Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Apps come and go, so the [FlixPrime team](/contact/) names one that runs well on your exact model at the moment. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan also cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
