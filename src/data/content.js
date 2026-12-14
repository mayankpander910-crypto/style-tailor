/* ──────────────────────────────────────────────────────────────────────────
   All site copy lives here so sections stay purely presentational.
   Brand: STYLES & TAILORS — a bespoke tailoring house.
   ────────────────────────────────────────────────────────────────────────── */

export const brand = {
  name: 'STYLES & TAILORS',
  short: 'Styles & Tailors',
  phone: '+91 79 4000 2424',
  phoneHref: 'tel:+917940002424',
  email: 'atelier@stylesandtailors.com',
  emailHref: 'mailto:atelier@stylesandtailors.com',
  hours: 'Mon–Sat  10.00 – 19.30   (IST)',
  address: 'The Atelier, 14 Ashram Road, Ahmedabad, Gujarat 380009',
}

export const nav = [
  { label: 'Commissions', href: '#commissions' },
  { label: 'The House', href: '#house' },
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Journal', href: '#journal' },
]

export const hero = {
  wordLeft: 'STYLES',
  wordRight: 'TAILORS',
  words: ['Hand-cut', 'cloth', 'for a life', 'well lived'],
  kicker: ['BESPOKE TAILORING', 'SINCE 1974'],
  scrollHint: 'Scroll',
  image: '/images/hero-lookbook.webp',
  imageFallback: '/images/hero-lookbook.jpg',
  imageAlt:
    'A gentleman seated in a tailored three-piece suit inside the Styles & Tailors fitting room, a tailor waiting beside a rail of finished jackets.',
}

export const intro = {
  eyebrow: 'YOUR SUIT IS 100% CUT FOR YOU',
  titleBefore: 'Bespoke tailoring, made ',
  titleItalic: 'to measure',
  paragraphs: [
    'At Styles & Tailors we hold to two convictions: precision and patience. Every commission begins with a conversation and a tape, and ends with a garment that only you could wear — a considered blend of cloth, cut and quiet handwork.',
    'Our cutters and coatmakers are trained in the old way: taking your ambitions, noting the way you stand and move, and drafting a pattern from nothing but paper, chalk and experience. The result is a suit that is entirely yours.',
  ],
  badges: [
    { top: 'Est.', mid: '1974', bottom: 'Ahmedabad' },
    { top: 'Hand-cut', mid: '50+', bottom: 'Hours per coat' },
    { top: 'Mill cloths', mid: '12', bottom: 'Mills of Europe' },
  ],
  imageMain: '/images/intro-client.webp',
  imageMainFallback: '/images/intro-client.jpg',
  imageMainAlt: 'A tailor and his client reviewing cloth swatches together on the atelier sofa.',
  imageDetail: '/images/intro-detail.webp',
  imageDetailFallback: '/images/intro-detail.jpg',
  imageDetailAlt: 'Close detail of pick-stitching along the lapel of a finished jacket.',
}

export const film = {
  eyebrow: 'THE HOUSE FILM',
  titleBefore: 'Cloth, cut and ',
  titleItalic: 'character',
  caption:
    'A quiet morning at the atelier — chalk, shears and the long patient stitch. Eleven seconds inside the room where every Styles & Tailors commission is made.',
  poster: '/images/film-poster.jpg',
  posterWebp: '/images/film-poster.webp',
  sources: [
    { src: '/video/atelier-film-720.mp4', media: '(max-width: 767px)' },
    { src: '/video/atelier-film.mp4' },
  ],
  stat: { value: '11', unit: 'SEC', label: 'Inside the atelier' },
}

export const values = {
  eyebrow: 'WHY CHOOSE US',
  titleBefore: 'The measure of a ',
  titleItalic: 'tailor',
  items: [
    {
      title: 'Precision',
      body: 'Every pattern is drafted for one body only. We take twenty-eight measures, note the slope of a shoulder and the set of a sleeve, and cut cloth that answers to neither fashion nor approximation.',
    },
    {
      title: 'Patience',
      body: 'A two-piece takes eight weeks and three fittings. A coat is worked by one pair of hands from first chalk mark to final press, with hand-padded chests and pick-stitched edges that soften with the years.',
    },
  ],
  note: 'Excellence and authenticity, sewn in.',
}

export const commissions = {
  eyebrow: 'SIGNATURE COMMISSIONS',
  titleBefore: 'Our ',
  titleItalic: 'Exclusive',
  titleAfter: ' Suits',
  body: 'Each commission is drafted from a blank sheet of pattern paper and cut from cloth we would wear ourselves. From boardroom two-pieces to black-tie dinner suits, every garment passes through the same twenty-eight measurements, three fittings and fifty hours of handwork. Choose a cloth, choose a cut — we take care of the rest.',
  cta: { label: 'Explore the collection', href: '#disciplines' },
  hint: 'Scroll to travel the collection',
  items: [
    {
      before: 'The Ashram Two-Piece — ',
      italic: 'Boardroom,',
      after: ' Unhurried',
      blurb: 'A single-breasted two-piece in worsted from a Huddersfield mill — clean shoulder, natural line, a suit for the long working week.',
      chip: '8 WEEKS',
      chipNew: false,
      image: '/images/suit-city.webp',
      fallback: '/images/suit-city.jpg',
      alt: 'Client seated in a tailored charcoal three-piece in the fitting-room chair.',
    },
    {
      before: 'The Midnight Dinner Suit — ',
      italic: 'Black Tie,',
      after: ' In Fine Form',
      blurb: 'Shawl lapels in silk grosgrain, a hand-padded chest and a pattern that holds its line until the last of the night.',
      chip: '10 WEEKS',
      chipNew: false,
      image: '/images/suit-black-tie.webp',
      fallback: '/images/suit-black-tie.jpg',
      alt: 'Gentleman fastening the jacket of a black dinner suit.',
    },
    {
      before: 'The Riviera Evening Jacket — ',
      italic: 'Evening,',
      after: ' Cut Loose',
      blurb: 'A soft-shouldered evening jacket with a gently extended shoulder and a lapel rolled all the way to the waist.',
      chip: '6 WEEKS',
      chipNew: true,
      image: '/images/suit-velvet.webp',
      fallback: '/images/suit-velvet.jpg',
      alt: 'Client in a dark pinstripe three-piece seated in the fitting room.',
    },
    {
      before: 'The Lowland Pageant — ',
      italic: 'Tweed,',
      after: ' With Somewhere To Be',
      blurb: 'A sporting three-piece in herringbone tweed, cut a little fuller through the chest and finished with horn buttons.',
      chip: '12 WEEKS',
      chipNew: false,
      image: '/images/suit-tweed.webp',
      fallback: '/images/suit-tweed.jpg',
      alt: 'Full-length black-and-white portrait of a gentleman in black tie.',
    },
    {
      before: '',
      italic: 'The Tailor’s Conversation',
      after: '',
      blurb: 'The first appointment is a long one: a seat, a cloth book and twenty-eight measures. Everything that follows is drafted from that hour.',
      chip: 'BY APPOINTMENT',
      chipNew: false,
      image: '/images/suit-conversation.webp',
      fallback: '/images/suit-conversation.jpg',
      alt: 'A client adjusting his tie in a checked waistcoat beside the fitting-room mirror.',
    },
    {
      before: 'The Maker’s Mark — ',
      italic: 'Made,',
      after: ' Not Manufactured',
      blurb: 'Our house cut, shown in detail: working buttonholes, pick-stitched edges and a chest hand-padded over a day of quiet work.',
      chip: 'HOUSE CUT',
      chipNew: false,
      image: '/images/suit-construction.webp',
      fallback: '/images/suit-construction.jpg',
      alt: 'Close detail of pick-stitching and working buttonholes on a dark jacket.',
    },
    {
      before: 'The Canvas & Basting — ',
      italic: 'Beneath',
      after: ' the Surface',
      blurb: 'What nobody sees: horsehair canvas, a floating chest piece, basted by hand and trimmed to your own posture before the cloth is closed.',
      chip: 'HANDWORK',
      chipNew: true,
      image: '/images/suit-linen.webp',
      fallback: '/images/suit-linen.jpg',
      alt: 'The inside of a jacket opened to show the canvas, basting stitches and lining.',
    },
    {
      before: 'The Heritage Brogue — ',
      italic: 'Tradition,',
      after: ' In Every Stitch',
      blurb: 'Our most requested pairing — a classic English last, a worsted twill and the quiet certainty of things made well.',
      chip: '8 WEEKS',
      chipNew: false,
      image: '/images/suit-heritage.webp',
      fallback: '/images/suit-heritage.jpg',
      alt: 'A pair of polished brown brogues resting on the atelier bench.',
    },
  ],
}

export const disciplines = {
  items: [
    {
      index: '01',
      theme: 'ivory',
      eyebrow: 'UNIQUE TAILORING DISCIPLINES',
      titleBefore: '',
      titleItalic: 'Hand-Measured',
      titleAfter: ' Fitting',
      body: 'The tape comes out before a single word about cloth. We measure standing, seated and mid-gesture, then draft a paper pattern that belongs to you alone.',
      image: '/images/disc-bespoke.webp',
      fallback: '/images/disc-bespoke.jpg',
      alt: 'Tailor measuring a client’s shoulder with a tape while the client stands in a waistcoat.',
    },
    {
      index: '02',
      theme: 'mauve',
      eyebrow: 'UNIQUE TAILORING DISCIPLINES',
      titleBefore: '',
      titleItalic: 'A Closet',
      titleAfter: ' of Mill Cloth',
      body: 'Worsteds from Huddersfield, flannels from Biella, linen from Ireland. Every bolt is chosen by hand and kept in the atelier for your next commission.',
      image: '/images/disc-fabric.webp',
      fallback: '/images/disc-fabric.jpg',
      alt: 'Layered bolts of fine suiting cloth in muted stripes and checks.',
    },
    {
      index: '03',
      theme: 'sage',
      eyebrow: 'UNIQUE TAILORING DISCIPLINES',
      titleBefore: '',
      titleItalic: 'Chalk, Shears',
      titleAfter: ' & Paper',
      body: 'Patterns are laid, marked and cut by hand at a bench the width of the room — the slow way, because the slow way is the accurate way.',
      image: '/images/disc-cut.webp',
      fallback: '/images/disc-cut.jpg',
      alt: 'A cutter leaning over the long atelier bench, marking dark cloth with chalk.',
    },
    {
      index: '04',
      theme: 'plum',
      eyebrow: 'UNIQUE TAILORING DISCIPLINES',
      titleBefore: '',
      titleItalic: 'Sewn',
      titleAfter: ' by Needle & Thread',
      body: 'A hand-padded chest, a rolled lapel, a sleeve set by feel. The stitches that matter are never left to a machine.',
      image: '/images/disc-needle.webp',
      fallback: '/images/disc-needle.jpg',
      alt: 'A coatmaker working a buttonhole by hand at the bench.',
    },
    {
      index: '05',
      theme: 'ink',
      eyebrow: 'UNIQUE TAILORING DISCIPLINES',
      titleBefore: '',
      titleItalic: 'Pressed',
      titleAfter: ' & Presented',
      body: 'Two or three fittings, a final press and a garment pressed into a box with paper and care. Then a quiet, well-earned moment in the mirror.',
      image: '/images/disc-finish.webp',
      fallback: '/images/disc-finish.jpg',
      alt: 'A finished suit jacket shaping on the tailor’s table beside the fitting-room mirror.',
    },
  ],
  cta: { label: 'More on the house process', href: '#house' },
}

export const atelier = {
  eyebrow: 'THE ATELIER',
  titleBefore: 'A room built for ',
  titleItalic: 'cloth',
  body: 'Fourteen Ashram Road has been a tailoring house since 1974. North light falls across the benches until late afternoon; the rest is shears, chalk and the low talk of fittings.',
  stats: [
    { value: '1974', label: 'The house opens' },
    { value: '28', label: 'Measures per client' },
    { value: '50+', label: 'Hours per coat' },
    { value: '3', label: 'Fittings, always' },
  ],
  gallery: [
    { image: '/images/atelier-workshop.webp', fallback: '/images/atelier-workshop.jpg', alt: 'The head cutter drafting a pattern at the atelier’s long bench.', caption: 'The cutting table, morning light' },
    { image: '/images/atelier-fitting.webp', fallback: '/images/atelier-fitting.jpg', alt: 'A client in a checked waistcoat during a fitting in the mirror.', caption: 'The second fitting' },
    { image: '/images/atelier-wardrobe.webp', fallback: '/images/atelier-wardrobe.jpg', alt: 'The tailor standing beside a finished dinner suit on a form.', caption: 'Finished, and ready for the box' },
    { image: '/images/atelier-machine.webp', fallback: '/images/atelier-machine.jpg', alt: 'Close-up of the atelier buttonhole machine.', caption: 'Finishing the lapel' },
    { image: '/images/atelier-advice.webp', fallback: '/images/atelier-advice.jpg', alt: 'Two tailors in conversation with a client on the atelier sofa.', caption: 'Where every commission starts' },
    { image: '/images/atelier-patterns.webp', fallback: '/images/atelier-patterns.jpg', alt: 'Hands marking blue cloth with tailor’s chalk.', caption: 'Marking the new pattern' },
    { image: '/images/atelier-chalk.webp', fallback: '/images/atelier-chalk.jpg', alt: 'A tailor working by hand at the bench, focused.', caption: 'Pick-stitching the edge' },
    { image: '/images/atelier-tailor.webp', fallback: '/images/atelier-tailor.jpg', alt: 'Portrait of the house’s senior tailor seated in the atelier.', caption: 'The senior tailor' },
  ],
  marquee: ['HAND-CUT', 'HAND-SEWN', 'HAND-FINISHED', 'EST. 1974'],
}

export const testimonials = {
  eyebrow: 'WHAT OUR CLIENTS SAY',
  titleBefore: 'Our latest ',
  titleItalic: 'client Testimonials',
  items: [
    {
      image: '/images/client-1.webp',
      fallback: '/images/client-1.jpg',
      alt: 'Tailor’s hand holding a cloth swatch book open on his knee.',
      quote: 'I have worn suits from London and Naples. The Ashram two-piece is the only one my wife asks me to wear twice in a week — the shoulders are simply right.',
      author: 'Mr. A. Mehta · Ahmedabad',
    },
    {
      image: '/images/client-2.webp',
      fallback: '/images/client-2.jpg',
      alt: 'Client seated in the fitting room in a tailored three-piece suit.',
      quote: 'Three fittings, each one a small lesson in how a jacket should sit. I walked in for a suit and left understanding my own posture.',
      author: 'Mr. R. Desai · Mumbai',
    },
    {
      image: '/images/client-3.webp',
      fallback: '/images/client-3.jpg',
      alt: 'Gentleman in a dark three-piece in the fitting-room chair.',
      quote: 'They kept my pattern from 2019 and sent a dinner suit this March without a single measurement retaken. It fell on me as if it had never left the room.',
      author: 'Mr. V. Shah · Surat',
    },
    {
      image: '/images/client-4.webp',
      fallback: '/images/client-4.jpg',
      alt: 'Tailor and client reviewing cloth books together on the sofa.',
      quote: 'The cloth book alone is worth the visit. We spent an afternoon among tweeds, and the suit that came out of it has become my winter uniform.',
      author: 'Mr. K. Patel · Vadodara',
    },
    {
      image: '/images/client-5.webp',
      fallback: '/images/client-5.jpg',
      alt: 'Client adjusting his collar in a check waistcoat before a mirror.',
      quote: 'For my daughter’s wedding I wanted one suit, perfectly cut. The house delivered two fittings, a patient tailor and a quiet confidence all evening.',
      author: 'Mr. S. Iyer · Ahmedabad',
    },
  ],
}

export const team = {
  eyebrow: 'OUR TEAM',
  titleBefore: '',
  titleItalic: 'Meet',
  titleAfter: ' our team',
  cta: { label: 'More about our team', href: '#enquire' },
  members: [
    { role: 'Master Tailor', name: 'Rafiq Ahmed', image: '/images/team-senior.webp', fallback: '/images/team-senior.jpg', alt: 'Portrait of the master tailor with a measuring tape around his neck, arms folded in the workshop.' },
    { role: 'Head Cutter', name: 'Noor Siddiqui', image: '/images/team-cutter.webp', fallback: '/images/team-cutter.jpg', alt: 'Portrait of the head cutter standing by a rail of garments in the atelier.' },
    { role: 'Coatmaker', name: 'Elena D’Souza', image: '/images/team-cloth.webp', fallback: '/images/team-cloth.jpg', alt: 'Portrait of the coatmaker with a tape measure and shears in the workroom.' },
    { role: 'Atelier Finisher', name: 'Meera Nair', image: '/images/team-finisher.webp', fallback: '/images/team-finisher.jpg', alt: 'Portrait of the finisher at her machine in the atelier.' },
    { role: 'Cloth Consultant', name: 'Ananya Rao', image: '/images/team-workshop.webp', fallback: '/images/team-workshop.jpg', alt: 'Portrait of the cloth consultant in a striped shirt in the pattern room.' },
  ],
}

export const contact = {
  eyebrow: 'CONTACT US',
  titleBefore: 'For further information ',
  titleItalic: 'please contact us at',
  label: 'CONTACT',
  enquireEyebrow: 'ENQUIRE NOW',
  enquireTitleBefore: '',
  enquireTitleItalic: 'A Suit',
  enquireTitleAfter: ' Beyond Expectation – Designed for You',
  body: 'At Styles & Tailors, we take on a limited number of commissions each season so that every garment receives the attention it deserves.',
  list: [
    'Commissions generally begin around ₹1,80,000 for a two-piece, cloth and fittings included.',
    'You will be paired with one cutter, who stays with your pattern from first measure to final press.',
    'Your cutter will be here to support you through every fitting at the atelier.',
  ],
  question: 'Does this fit what you have in mind for your wedding?',
  yes: 'Yes',
  yesNote: 'A cutter will call you within one working day.',
}

export const journal = {
  eyebrow: 'THE JOURNAL',
  titleBefore: 'Recent ',
  titleItalic: 'tailoring stories',
  body: 'From cloth-room notes to the quiet business of fittings, discover the ideas, people and seasonal craft that make a bespoke suit worth waiting for.',
  cta: { label: 'Explore the journal', href: '#journal' },
  posts: [
    { date: 'Nov 18 2026', titleBefore: 'The cut that flatters ', titleItalic: 'the shorter man', titleAfter: '', image: '/images/journal-1.webp', fallback: '/images/journal-1.jpg', alt: 'A rack of fine dark suiting cloth in the atelier.' },
    { date: 'Oct 26 2026', titleBefore: '', titleItalic: 'Cloth notes', titleAfter: ': choosing a winter worsted', image: '/images/journal-2.webp', fallback: '/images/journal-2.jpg', alt: 'Two tailors reviewing cloth books on the sofa.' },
    { date: 'Oct 02 2026', titleBefore: 'A short history of ', titleItalic: 'the hand-padded chest', titleAfter: '', image: '/images/journal-3.webp', fallback: '/images/journal-3.jpg', alt: 'A cutter marking cloth by hand at the bench.' },
    { date: 'Sep 14 2026', titleBefore: 'Wedding season: ', titleItalic: 'a groom’s timeline', titleAfter: '', image: '/images/journal-4.webp', fallback: '/images/journal-4.jpg', alt: 'A client at a fitting in a checked waistcoat.' },
    { date: 'Aug 30 2026', titleBefore: 'How ', titleItalic: 'a dinner suit', titleAfter: ' is made in fifty hours', image: '/images/journal-5.webp', fallback: '/images/journal-5.jpg', alt: 'The master tailor in his studio, arms crossed.' },
    { date: 'Aug 08 2026', titleBefore: '', titleItalic: 'Reading a cloth book', titleAfter: ' like a tailor', image: '/images/journal-6.webp', fallback: '/images/journal-6.jpg', alt: 'Close detail of pick-stitching on a lapel.' },
    { date: 'Jul 19 2026', titleBefore: 'Linen: ', titleItalic: 'the summer suit', titleAfter: ' that folds', image: '/images/journal-7.webp', fallback: '/images/journal-7.jpg', alt: 'Chalk and cloth on the cutting table.' },
    { date: 'Jun 27 2026', titleBefore: 'Three fittings, ', titleItalic: 'and why', titleAfter: ' they matter', image: '/images/journal-8.webp', fallback: '/images/journal-8.jpg', alt: 'A tailor adjusting a sleeve during a fitting.' },
  ],
}

export const press = {
  eyebrow: 'THE HOUSE’S REPUTATION',
  titleBefore: '',
  titleItalic: 'Don’t just',
  titleAfter: ' take our word for it',
  body: 'For five decades the house has been recognised by the people who notice such things — for cut, for cloth and for the quiet insistence on doing it by hand.',
  logos: [
    { name: 'The Cloth Review', accent: 'Monocle', sub: 'Tailor of the Year' },
    { name: 'GQ', accent: 'GQ', sub: 'Best Bespoke, West' },
    { name: 'Forbes', accent: 'Forbes', sub: 'Craftsmanship Honours' },
    { name: 'Vogue', accent: 'Vogue', sub: 'The Wedding Issue' },
  ],
}

export const faq = {
  label: 'Questions gentlemen ask',
  items: [
    {
      q: 'How long does a bespoke commission take?',
      a: 'A two-piece is usually eight weeks from first measure to final press, a dinner suit ten. We schedule three fittings in that time. If you need a garment for a date, tell us at the first visit and we will draft the calendar around it.',
    },
    {
      q: 'What does a Styles & Tailors suit cost?',
      a: 'Commissions begin around ₹1,80,000 for a two-piece in house worsted, cloth and fittings included. Cloth from European mills, dinner suits and tweed sportswear are quoted per commission once the cloth is chosen.',
    },
    {
      q: 'Do you keep my pattern for future suits?',
      a: 'Yes. Your paper pattern is kept in the atelier with a note of every cloth, date and small adjustment. Reorders — a second pair of trousers, a new buttonhole, a whole new suit in a different cloth — are made from your pattern without retaking the twenty-eight measures.',
    },
    {
      q: 'Can you work from a suit I already own?',
      a: 'We can. Bring the suit you love and we will read its pattern, note the shoulder, the drop and the sleeve pitch, then draft a new one that leaves out whatever you would like improved.',
    },
  ],
}

export const footer = {
  newsletter: {
    eyebrow: 'NEWSLETTER',
    titleBefore: 'Receive ',
    titleItalic: 'inspiration',
    titleAfter: ' in your inbox',
    placeholder: 'Email Address',
    submit: 'Subscribe',
    subscribingAs: 'SUBSCRIBING AS',
    roles: ['Client', 'Referral', 'Press'],
    note: 'One letter each season. No noise, no spam — unsubscribe whenever you like.',
    thanks: 'Thank you — your first letter will arrive with the next cloth delivery.',
  },
  columns: [
    {
      title: 'EXPLORE',
      links: ['Commissions', 'The House', 'Disciplines', 'The Atelier', 'Journal'],
    },
    {
      title: 'LEARN',
      links: ['About Us', 'Our Team', 'The Making of a Suit', 'Why Styles & Tailors', 'Testimonials'],
    },
    {
      title: 'CONNECT',
      links: [],
    },
  ],
  addressLabel: 'ADDRESS',
  social: ['Instagram', 'Pinterest', 'YouTube', 'LinkedIn'],
  copyright: '© 2026 Styles & Tailors',
  legal: ['Privacy Policy', 'Terms & Conditions'],
  credit: 'Hand-cut in Ahmedabad',
}
