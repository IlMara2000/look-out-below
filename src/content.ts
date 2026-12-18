// Every string, image and piece of seed data on the site lives here.
// Swap the copy for your own game; the components only read from this file.

/** Every image is routed through this map. Replace the files in
 * public/images (or point these at your CDN) to use real key art. */
export const IMAGES = {
  heroPiano: '/images/hero-piano.webp',
  keyArt: '/images/press-keyart.webp',
  shotPlaza: '/images/press-shot-1.webp',
  shotStreet: '/images/press-shot-2.webp',
  devlogSketchbook: '/images/devlog-sketchbook.webp',
  devlogDuck: '/images/devlog-duck.webp',
  devlogCrowd: '/images/devlog-crowd.webp',
} as const

export const brand = {
  name: 'Look Out Below',
  studio: 'Small Umbrella Games',
  tagline: 'Dodge what falls. Keep your three hats. Go as deep as you can.',
  short: 'A hand-drawn dodging game under a clumsy sky.',
  releaseLine: 'Out next spring on desktop and in your browser',
  footerCredit: 'Drawn by hand at Small Umbrella Games',
  footerFont: 'The title font is Londrina Solid',
}

export const nav = [
  { to: '/play', label: 'Play' },
  { to: '/tutorial', label: 'Tutorial' },
  { to: '/characters', label: 'Characters' },
  { to: '/devlog', label: 'Devlog' },
  { to: '/press', label: 'Press kit' },
] as const

export const footerLinks = [
  { to: '/play', label: 'Play the demo' },
  { to: '/tutorial', label: 'How to play' },
  { to: '/characters', label: 'Characters' },
  { to: '/devlog', label: 'Devlog' },
  { to: '/press', label: 'Press kit' },
  { to: '/styleguide', label: 'Style guide' },
] as const

/** Words the crowd mutters on the home screen. */
export const crowdChatter = ['uh oh', 'hm?', 'is it raining', 'duck!', 'not again', 'piano?']

export const home = {
  start: 'Play the demo',
  tutorial: 'How to play',
  bestLabel: 'Best depth',
  storyTitle: 'How it plays',
  storyBody: 'Move left and right to dodge falling objects. Each dodge adds to your depth score. Catch a button for ten points. Three hats absorb three hits; lose all three and the run ends. Progress stays in this browser.',
  storyCta: 'Play the demo',
  features: [
    {
      title: 'Watch the shadows',
      body: 'Every falling object marks the ground first. The shadow grows as the object gets closer. Step out before it lands.',
    },
    {
      title: 'Left and right',
      body: 'Move with the arrow keys, A and D, or drag on a touch screen. Burn a button for ten points along the way. The sky gets busier as you go.',
    },
    {
      title: 'Meet the crowd',
      body: 'Set a new best depth to unlock more survivors. Each one has a hat, a habit and a strong opinion about pianos.',
    },
  ],
  galleryTitle: 'Meet the crowd',
  galleryBody: 'Set a new best depth to unlock more survivors. Each one has a hat, a habit and a strong opinion about pianos.',
  galleryCta: 'See characters',
  devlogTitle: 'From the devlog',
  devlogCta: 'Read the devlog',
  wishlistTitle: 'The full game',
  wishlistBody: 'The full version adds six neighbourhoods, a changing weather forecast and one pigeon. The browser demo is free to play now.',
}

export type FallerKind = 'teacup' | 'pot' | 'anvil' | 'piano' | 'coin'

export const fallers: Array<{ kind: FallerKind; name: string; note: string; points: string }> = [
  { kind: 'teacup', name: 'Teacup', note: 'Small shadow, quick fall. Easy to step away from.', points: '+1 when dodged' },
  { kind: 'pot', name: 'Flower pot', note: 'Medium shadow. Someone upstairs is careless.', points: '+1 when dodged' },
  { kind: 'anvil', name: 'Anvil', note: 'Fast drop with a late shadow.', points: '+2 when dodged' },
  { kind: 'piano', name: 'Piano', note: 'Wide shadow, slow fall. Step well clear of it.', points: '+3 when dodged' },
  { kind: 'coin', name: 'Button', note: 'Safe to touch. Stand under it to catch it.', points: '+10 when caught' },
]

export const play = {
  title: 'Play',
  intro: 'Move left and right to dodge falling objects. Each dodge adds to your depth score, and a button adds ten. You have three hats.',
  controlsKeys: 'Arrow keys or A and D to move. Space, P or Escape to pause.',
  controlsTouch: 'Drag on the game area or hold the arrow buttons to move.',
  ready: 'Ready to play',
  readyBody: 'Move left and right. Dodge falling objects. Catch buttons for +10.',
  start: 'Start run',
  resume: 'Resume',
  restart: 'Restart run',
  paused: 'Paused',
  pausedBody: 'Your run is on hold.',
  over: 'Out of hats',
  overBody: (score: number, best: number, isBest: boolean) =>
    isBest ? `New best depth: ${score}.` : `Depth ${score}. Best ${best}.`,
  again: 'Play again',
  history: 'Recent runs',
  historyEmpty: 'No runs yet. Progress is saved in this browser.',
  clear: 'Clear progress',
  cleared: 'Progress cleared',
  playingAs: 'Playing as',
  change: 'Change',
  score: 'Depth',
  best: 'Best',
  hats: 'Hats',
  left: 'Move left',
  right: 'Move right',
  pause: 'Pause',
}

export const tutorial = {
  title: 'How to play',
  intro: 'Four things to know before you start a run.',
  steps: [
    {
      title: 'Find yourself',
      body: 'You are the character with the arrow above your head. The crowd in the background cannot hurt you.',
      tip: 'Arrow keys, A and D, or drag on the game area.',
      scene: 'you',
    },
    {
      title: 'Watch for shadows',
      body: 'A dark oval shows where each object will land. It grows as the object gets closer. Move out before it lands.',
      tip: 'Each object you dodge adds to your depth score.',
      scene: 'shadow',
    },
    {
      title: 'Catch buttons',
      body: 'Buttons fall alongside the debris. Stand under one to catch it for ten points. They never hurt you.',
      tip: 'Safe to touch.',
      scene: 'coin',
    },
    {
      title: 'Keep your hats',
      body: 'You start with three hats. Each hit removes one. Lose all three and the run ends. Set a new best depth to unlock more characters.',
      tip: 'Progress stays in this browser.',
      scene: 'hats',
    },
  ],
  next: 'Next',
  back: 'Back',
  finish: 'Play now',
  stepLabel: (i: number, n: number) => `Step ${i} of ${n}`,
  whatFalls: 'What falls',
}

export type Hat = 'none' | 'beanie' | 'top' | 'cap' | 'bucket' | 'bow'
export type Accessory = 'none' | 'scarf' | 'umbrella' | 'bag' | 'glasses' | 'ladder'
export type Tint = 'paper' | 'ink' | 'smudge' | 'butter'

export type Character = {
  id: string
  name: string
  role: string
  bio: string
  habit: string
  says: string
  unlockAt: number
  hat: Hat
  accessory: Accessory
  tint: Tint
  speed: number
  group: 'starter' | 'regular' | 'rare'
}

export const characters: Character[] = [
  { id: 'pip', name: 'Pip', role: 'The new one', bio: 'Arrived this morning. Has not yet looked up. Will learn.', habit: 'Waves at falling objects.', says: 'hello?', unlockAt: 0, hat: 'none', accessory: 'none', tint: 'paper', speed: 3, group: 'starter' },
  { id: 'dot', name: 'Dot', role: 'Very punctual', bio: 'Always on time, which is unfortunate when the piano is also on time.', habit: 'Checks a watch that is not there.', says: 'right on cue', unlockAt: 0, hat: 'beanie', accessory: 'scarf', tint: 'smudge', speed: 3, group: 'starter' },
  { id: 'mo', name: 'Mo', role: 'Umbrella optimist', bio: 'Believes an umbrella stops anything. It does not stop anvils.', habit: 'Opens the umbrella indoors.', says: 'I came prepared', unlockAt: 15, hat: 'none', accessory: 'umbrella', tint: 'paper', speed: 2, group: 'regular' },
  { id: 'bea', name: 'Bea', role: 'Bucket collector', bio: 'Carries a bucket for catching buttons. Has caught one teacup by mistake.', habit: 'Counts buttons out loud.', says: 'forty-one', unlockAt: 30, hat: 'bucket', accessory: 'bag', tint: 'smudge', speed: 3, group: 'regular' },
  { id: 'otto', name: 'Otto', role: 'Retired piano mover', bio: 'Moved pianos for thirty years. Now they move toward him.', habit: 'Hums scales while dodging.', says: 'mind the lid', unlockAt: 50, hat: 'cap', accessory: 'none', tint: 'ink', speed: 2, group: 'regular' },
  { id: 'juno', name: 'Juno', role: 'Fashionably late', bio: 'Shows up exactly one second after everything lands. A survival strategy.', habit: 'Never runs. Strolls.', says: 'did I miss it', unlockAt: 80, hat: 'top', accessory: 'glasses', tint: 'paper', speed: 4, group: 'rare' },
  { id: 'fig', name: 'Fig', role: 'Ladder enthusiast', bio: 'Nobody knows where the ladder came from or where Fig is taking it.', habit: 'Apologises to the ladder.', says: 'coming through', unlockAt: 120, hat: 'beanie', accessory: 'ladder', tint: 'smudge', speed: 2, group: 'rare' },
  { id: 'sunny', name: 'Sunny', role: 'The lucky one', bio: 'Has never been bonked. Probably. Wears yellow so the sky can see them.', habit: 'Smiles at shadows.', says: 'lovely weather', unlockAt: 200, hat: 'bow', accessory: 'none', tint: 'butter', speed: 4, group: 'rare' },
]

export const charactersPage = {
  title: 'Characters',
  intro: 'Eight survivors of a sinking city. Set a new best depth to unlock them.',
  filters: [
    { id: 'all', label: 'Everyone' },
    { id: 'unlocked', label: 'Unlocked' },
    { id: 'locked', label: 'Locked' },
  ],
  empty: 'No characters match this filter. Play a run to unlock more of the crowd.',
  emptyCta: 'Play the demo',
  lockedLabel: (n: number) => `Best depth ${n} to unlock`,
  select: 'Play as this character',
  selected: 'Selected',
  habit: 'Habit',
  speed: 'Speed',
  unlocked: 'Unlocked',
}

export type DevlogPost = {
  slug: string
  title: string
  date: string
  tag: 'Art' | 'Design' | 'Tech' | 'News'
  image: keyof typeof IMAGES
  excerpt: string
  body: Array<{ h?: string; p?: string; list?: string[] }>
}

export const devlog: { title: string; intro: string; all: string; empty: string; back: string; readMore: string; posts: DevlogPost[] } = {
  title: 'Devlog',
  intro: 'Notes from a very small studio making a game about a sinking city and very large falling things.',
  all: 'All posts',
  empty: 'No posts with that tag yet.',
  back: 'All posts',
  readMore: 'Read post',
  posts: [
    {
      slug: 'shadows-first',
      title: 'Why everything casts a shadow first',
      date: '2026-10-28',
      tag: 'Design',
      image: 'devlogDuck',
      excerpt: 'Our first playtest had no warning at all. Nine out of ten players called it unfair. The tenth was my mum.',
      body: [
        { p: 'The very first build of Look Out Below dropped objects straight onto the street. You could see them coming if you watched the top of the screen, but nobody watches the top of the screen. Players watch their feet.' },
        { h: 'Shadows are the warning' },
        { p: 'So the warning moved to where people were already looking. Every object now casts a grey oval on the ground a little under a second before it lands. The oval grows as the object falls, so the size tells you two things at once: how big it is and how soon it arrives.' },
        { list: ['Teacups get a small, quick shadow.', 'Pianos get a huge, slow one that you can walk out of if you go sideways.', 'Anvils cheat: their shadow appears late and grows fast.'] },
        { p: 'Complaints about fairness went from nine in ten to roughly zero. Complaints about anvils went up. That feels right.' },
      ],
    },
    {
      slug: 'drawing-forty-people',
      title: 'Drawing forty tiny people by hand',
      date: '2026-10-09',
      tag: 'Art',
      image: 'devlogSketchbook',
      excerpt: 'Every character starts as a circle and a bean. The trick is the hats.',
      body: [
        { p: 'Characters in Look Out Below are about twenty pixels tall on a laptop. At that size a face is a waste of ink, so the personality lives in silhouettes: a hat, a bag, a ladder, a lean.' },
        { h: 'The boil' },
        { p: 'Line art redraws itself three times a second with a slightly different wobble. Animators call this boiling. It makes a still crowd feel alive without anyone moving. If your system asks for reduced motion, the boil switches off and the lines hold still.' },
        { p: 'We kept the palette to paper, ink and two greys, plus one yellow person in every crowd. Find them.' },
      ],
    },
    {
      slug: 'browser-demo',
      title: 'The demo now runs in your browser',
      date: '2026-09-17',
      tag: 'News',
      image: 'devlogCrowd',
      excerpt: 'No download, no account. Scores stay on your device.',
      body: [
        { p: 'The demo on this site is the real game loop, trimmed to one street. It runs on a single canvas, works with a keyboard or a thumb, and keeps your best score in your browser so you can come back to it.' },
        { h: 'What is in it' },
        { list: ['One street and five falling things.', 'Eight characters to unlock.', 'Pause any time with Space, P or Escape.'] },
        { p: 'Tell us what you think. Especially if you beat 200.' },
      ],
    },
    {
      slug: 'sixty-frames-of-panic',
      title: 'Sixty frames of panic',
      date: '2026-08-30',
      tag: 'Tech',
      image: 'shotPlaza',
      excerpt: 'How a canvas, a fixed timestep and a lot of grey ovals keep the game fair on slow laptops.',
      body: [
        { p: 'Fairness in a dodging game depends on time, not frames. A slow laptop should get the same warning as a fast one. So the game updates in fixed steps and only draws as often as the screen allows.' },
        { h: 'Small numbers' },
        { p: 'The whole game state is a list of objects with a position, a speed and a shadow. When a tab is hidden the loop pauses itself, so you never come back to a run that ended without you.' },
      ],
    },
  ],
}

export const press = {
  title: 'Press kit',
  intro: 'Facts, images and a request form for Look Out Below, a hand-drawn dodging game set in a sinking city.',
  factsTitle: 'Fact sheet',
  facts: [
    { k: 'Developer', v: 'Small Umbrella Games' },
    { k: 'Based in', v: 'A flat with a very low ceiling' },
    { k: 'Release', v: 'Next spring' },
    { k: 'Platforms', v: 'Windows, macOS, browser' },
    { k: 'Price', v: 'To be announced' },
    { k: 'Players', v: 'Single player' },
  ],
  descriptionTitle: 'Description',
  description: [
    'Look Out Below is a hand-drawn dodging game set in a sinking city. Teacups, flower pots, anvils and the occasional piano fall from the sky, and each one casts a shadow before it lands. Move out of the shadow to score a point, catch a button for ten, and keep at least one of your three hats.',
    'A run lasts about a minute or two. The sky gets busier as you go, and a higher best depth unlocks more survivors from the crowd.',
  ],
  featuresTitle: 'Features',
  features: [
    'Left and right controls for keyboard and touch screens',
    'Shadows that show where and when an object lands',
    'Eight characters to unlock with your best depth, each with a hat and a habit',
    'Hand-drawn line art that gently redraws itself',
    'Progress saved in your browser, no account needed',
  ],
  mediaTitle: 'Images',
  mediaNote: 'Hand-drawn key art and screenshots. Use the download link, or right-click to save.',
  media: [
    { image: 'keyArt' as const, title: 'Key art', alt: 'Tiny doodle people in a town square looking up at a teacup, an anvil and a flower pot falling from the sky.' },
    { image: 'shotPlaza' as const, title: 'The plaza', alt: 'Doodle people scattering across a plaza as a piano falls toward a big grey shadow.' },
    { image: 'shotStreet' as const, title: 'Rainy street', alt: 'A pencil-drawn street where tiny people hold umbrellas under falling teacups.' },
  ],
  download: 'Download',
  logoTitle: 'Logo',
  logoNote: 'The wordmark on paper and on ink. Leave the eyes looking up.',
  requestTitle: 'Request a key',
  requestBody: 'Writers, streamers and festivals can request an early build through the form below. We reply to every request within a week.',
  form: {
    name: 'Your name',
    email: 'Email',
    outlet: 'Outlet or channel',
    outletHint: 'A site, a channel or a festival name.',
    kind: 'You are',
    kinds: [
      { id: 'press', label: 'Press' },
      { id: 'creator', label: 'Creator' },
      { id: 'festival', label: 'Festival' },
      { id: 'other', label: 'Other' },
    ],
    message: 'Anything else (optional)',
    submit: 'Send request',
    sending: 'Sending',
    success: (ref: string) => `Request sent. Your reference is ${ref}. We will reply within a week.`,
    another: 'Send another',
    networkError: 'Could not reach the server. Check your connection and try again.',
  },
}

export const notFound = {
  title: 'Page not found',
  body: 'This page does not exist. Go back to the home screen or start a run.',
  home: 'Back to home',
  play: 'Play the demo',
}
