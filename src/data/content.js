/** Marketing content blocks. Every claim in this file must stay accurate for FlixPrime. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Domestic leagues, European cup nights and international breaks. Kick-off times appear in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NHL, NBA, MLB and NFL', text: 'Sports networks plus single-game channels, so one fixture stands out even on a night packed with games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events have their own groups, easy to open when they go live.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Fresh releases, old favourites and genre shelves inside a 200,000+ title VOD library, each with a poster and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season', text: 'Choose a show, choose a season, press play. Start at episode one or carry on from where you stopped yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K shelf', text: 'Ultra HD channels and titles are gathered in one place, with Full HD copies nearby for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels that run all day, from the early bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and regional stations', text: 'Major networks and their local stations, listed city by city with the current show and the one after.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Travel, food, nature, reality and music channels for the evenings when no big match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ channels sit in their own group, and most player apps let you hide the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film afternoons', text: 'Animated features and family-friendly films in the on-demand library for a lazy Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from far-away homes', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for households that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'The button opens a message that is already written. After payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) arrives in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install the app and press play', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If you get stuck, the team is online.', href: '/installation/', cta: 'See the setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots: app title bar cropped, upscaled to 1920px wide
 * and served without re-compression. Captions describe only what is visible;
 * the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'fp-cap-10': [1920, 974],
  'fp-cap-11': [1920, 903],
  'fp-cap-12': [1920, 927],
  'fp-cap-13': [1920, 945],
  'fp-cap-14': [1920, 943],
  'fp-cap-01': [1920, 953],
  'fp-cap-02': [1920, 951],
  'fp-cap-03': [1920, 955],
  'fp-cap-04': [1920, 959],
  'fp-cap-05': [1920, 949],
  'fp-cap-06': [1920, 951],
  'fp-cap-07': [1920, 951],
  'fp-cap-08': [1920, 920],
  'fp-cap-09': [1920, 914],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'movies-nf', cat: 'vod', tag: 'Movies', image: S('fp-cap-01'), title: 'A poster shelf of streaming-platform movies', text: 'Rows of film posters with ratings and years inside a movie category, next to a long list of genre groups.' },
  { id: 'uk-sky', cat: 'sport', tag: 'UK football', image: S('fp-cap-02'), title: 'A UK sports channel list with a live match', text: 'A column of UK sports channels, each with its programme line, beside a football match playing in the preview window.' },
  { id: 'us-news', cat: 'live', tag: 'Local news', image: S('fp-cap-03'), title: 'A regional network station mid-bulletin', text: 'Stations of a US network listed by city, with a local news report on air and the player bar underneath.' },
  { id: 'nfl', cat: 'sport', tag: 'NFL', image: S('fp-cap-04'), title: 'NFL replay channels, one per game', text: 'A football package where every game has its own channel, with a match in progress in the live window.' },
  { id: 'mlb', cat: 'sport', tag: 'Baseball', image: S('fp-cap-05'), title: 'A baseball package with a pitcher on screen', text: 'Baseball channels named by game and inning, while the preview shows a pitcher mid-delivery.' },
  { id: 'news-net', cat: 'live', tag: 'News', image: S('fp-cap-06'), title: 'A news network group on a talk programme', text: 'A group of news and public-affairs channels with a studio conversation playing beside them.' },
  { id: 'now-playing', cat: 'vod', tag: 'Film player', image: S('fp-cap-07'), title: 'A film playing in the full player', text: 'The now-playing screen of a feature film with the progress bar, controls and a plot summary underneath.' },
  { id: 'es-movies', cat: 'vod', tag: 'Spanish films', image: S('fp-cap-08'), title: 'Spanish-language film posters', text: 'A film category filled with Spanish-language posters, each tile showing its year and rating.' },
  { id: 'es-vod', cat: 'vod', tag: 'Series', image: S('fp-cap-09'), title: 'A shelf of films and series in Spanish', text: 'Posters from an on-demand group with the full list of genre folders on the left.' },
  { id: 'laliga', cat: 'sport', tag: 'La Liga', image: S('fp-cap-10'), title: 'A La Liga match on a numbered channel', text: 'Spanish football channels listed by match, with a La Liga game playing in the preview window.' },
  { id: 'bbc-food', cat: 'live', tag: 'Documentary', image: S('fp-cap-11'), title: 'A food channel with its schedule strip', text: 'A general-interest group with a documentary on air and the timeline guide showing the next programmes.' },
  { id: 'es-tve', cat: 'live', tag: 'Spanish TV', image: S('fp-cap-12'), title: 'National channels with a news segment', text: 'A list of national channels with the current show shown for each, and a news interview playing live.' },
  { id: 'nl-disney', cat: 'vod', tag: 'Family', image: S('fp-cap-13'), title: 'A family and animation film category', text: 'Posters of animated and family films sorted by date added, with the category list on the left.' },
  { id: 'nl-sport', cat: 'sport', tag: 'Sport', image: S('fp-cap-14'), title: 'Dutch sports channels with a baseball intro', text: 'A sports group with numbered channels and an ESPN baseball broadcast starting in the preview window.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Pictures up to 4K', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. The result also depends on your device and [your internet line](/blog/stop-iptv-freezing/).' },
  { icon: 'epg', title: 'A real TV guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you read tonight’s schedule instead of flicking through channels.' },
  { icon: 'devices', title: 'Runs on your current gear', text: 'Put a player app on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) shows which suits which app.' },
  { icon: 'grid', title: 'Neat channel groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app on as many devices as you like. The [screen count of your plan](/pricing/) is how many play at the same moment.' },
  { icon: 'chat', title: 'People on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A real person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test before you pay', text: 'Ask for a [free trial](/free-trial/) and check how the picture holds up on your own TV and internet first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you test FlixPrime on your own screen before paying anything.' },
  { icon: 'plans', title: 'Clear prices', text: '[Each plan](/pricing/) shows its length, its screens and its monthly cost. No contract and no surprise extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for 3 regions', text: 'Built for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
