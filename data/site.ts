export const services = [
  {
    num: '01',
    title: 'Kitchen renovations',
    copy: 'Spaces designed around cooking, gathering and everyday life — from strip-out through cabinetry, worktops, electrics and finishing.',
    image: 'https://images.unsplash.com/photo-1749704647447-ab63fc360769',
    alt: 'Modern timber kitchen renovation'
  },
  {
    num: '02',
    title: 'Bathroom renovations',
    copy: 'Carefully considered layouts, lighting, surfaces and precise finishing — coordinated as one complete bathroom project.',
    image: 'https://images.unsplash.com/photo-1771239048293-72abf673adb2',
    alt: 'Minimal contemporary bathroom'
  },
  {
    num: '03',
    title: 'Complete home renovations',
    copy: 'One coordinated renovation spanning rooms, trades and finishes — with scope, sequencing and delivery kept under control.',
    image: 'https://images.unsplash.com/photo-1771888703723-01d85da1dae1',
    alt: 'Complete contemporary home interior'
  }
]

export const steps = [
  { num: '01', title: 'Tell us about your home', copy: "Send your project details, location, photographs and what you'd like to change." },
  { num: '02', title: 'Site visit & quotation', copy: 'We assess the work properly, discuss priorities and prepare a clear written quotation.' },
  { num: '03', title: 'Plan the work', copy: 'Scope, practical details, schedule and project commencement are agreed before construction begins.' },
  { num: '04', title: 'We build', copy: 'Trades and renovation work are coordinated through the project with communication kept clear.' },
  { num: '05', title: 'Final handover', copy: 'We review the finished work together, resolve final details and hand the space back ready to live in.' }
]

export const gallery = [
  { title: 'Oak Kitchen', meta: 'Kitchen / 2026', image: 'https://images.unsplash.com/photo-1749704647447-ab63fc360769', alt: 'Kitchen project' },
  { title: 'Stone Bathroom', meta: 'Bathroom / 2026', image: 'https://images.unsplash.com/photo-1771239048293-72abf673adb2', alt: 'Bathroom project' },
  { title: 'Open House', meta: 'Full renovation / 2026', image: 'https://images.unsplash.com/photo-1779314687592-7d64bea77e8a', alt: 'Full renovation project' }
]

export const principles = [
  { num: '01', title: 'Clear scope', copy: 'You know what work has been agreed before construction starts.' },
  { num: '02', title: 'One accountable team', copy: 'We coordinate the renovation rather than leaving you to manage separate trades.' },
  { num: '03', title: 'Communication throughout', copy: 'Project progress, questions and decisions stay visible as the work moves forward.' },
  { num: '04', title: 'Details matter', copy: 'The final five percent of a renovation is where good work becomes exceptional.' }
]

export const places = ['Richmond', 'Kingston', 'Wimbledon', 'Putney', 'Chelsea', 'Fulham']

export const serviceDetails = [
  {
    num: '01',
    title: 'Kitchen Renovations',
    copy: 'We design and deliver kitchens that work as hard as they look — planned around how you cook, gather and live, then built as one coordinated project.',
    image: 'https://images.unsplash.com/photo-1749704647447-ab63fc360769',
    alt: 'Dark contemporary kitchen with timber cabinetry and a large island',
    flip: false,
    items: [
      'Design & planning',
      'Cabinetry & storage',
      'Worktops & surfaces',
      'Plumbing & electrics',
      'Lighting & appliances',
      'Tiling & flooring'
    ]
  },
  {
    num: '02',
    title: 'Bathroom Renovations',
    copy: 'From layout to last fitting, bathrooms are handled as a complete room — waterproofing, tiling, lighting and ventilation sequenced with care.',
    image: 'https://images.unsplash.com/photo-1771239048293-72abf673adb2',
    alt: 'Bright bathroom with a freestanding tub and glass shower',
    flip: true,
    items: [
      'Layout optimisation',
      'Shower & bath installation',
      'Tiling & waterproofing',
      'Vanities & storage',
      'Lighting & ventilation',
      'Fixtures & fittings'
    ]
  },
  {
    num: '03',
    title: 'Whole Home Renovations',
    copy: 'One team across the house. Structure, finishes, joinery and decoration are planned together so the result feels calm, coherent and complete.',
    image: 'https://images.unsplash.com/photo-1771888703723-01d85da1dae1',
    alt: 'Contemporary living room with a fireplace and generous natural light',
    flip: false,
    items: [
      'Concept & design',
      'Structural alterations',
      'Full project management',
      'Interior finishes',
      'Flooring & joinery',
      'Decorating & styling'
    ]
  },
  {
    num: '04',
    title: 'Extensions & Conversions',
    copy: 'New space, properly integrated. Extensions, lofts and conversions are managed from planning through build, so the addition belongs to the house.',
    image: 'https://images.unsplash.com/photo-1779314687592-7d64bea77e8a',
    alt: 'Open-plan living space with garden-facing glass doors',
    flip: true,
    items: [
      'Home extensions',
      'Loft conversions',
      'Garage conversions',
      'Planning & approvals',
      'Building regulations',
      'Complete build'
    ]
  }
]

export const extraServices = [
  {
    title: 'Flooring & Finishing',
    copy: 'Timber, stone and refined surfaces, laid and finished to sit quietly with the rest of the room.',
    icon: 'floor'
  },
  {
    title: 'Painting & Decorating',
    copy: 'Careful preparation and a precise finish — colour, trim and detail treated as part of the architecture.',
    icon: 'paint'
  },
  {
    title: 'Repairs & Refurbishments',
    copy: 'Targeted work where a full renovation is not required, still held to the same standard of finish.',
    icon: 'repair'
  },
  {
    title: 'Bespoke Joinery',
    copy: 'Storage, panelling and fitted pieces made for the room — not bought off the shelf and forced to fit.',
    icon: 'joinery'
  }
]

export const projectFilters = ['All Projects', 'Kitchens', 'Bathrooms', 'Full Renovations', 'Extensions'] as const

export const featuredProject = {
  title: 'Richmond House',
  kicker: 'A complete ground-floor renovation',
  copy: 'Kitchen, flooring, lighting and bespoke storage brought together as one calm interior — planned, sequenced and finished under a single team.',
  type: 'Kitchen + living',
  timeline: '5 weeks',
  location: 'Richmond',
  category: 'Full Renovations',
  image: 'https://images.unsplash.com/photo-1749704647447-ab63fc360769',
  alt: 'Richmond House kitchen and dining renovation'
}

export const projects = [
  {
    title: 'Hampstead Kitchen',
    copy: 'A working kitchen rebuilt around storage, light and a quieter daily rhythm.',
    meta: 'Kitchen renovation / 2026',
    category: 'Kitchens',
    image: 'https://images.unsplash.com/photo-1783125127024-3f3eda015db4',
    alt: 'Hampstead kitchen renovation'
  },
  {
    title: 'Wimbledon Bathroom',
    copy: 'A compact bathroom opened up with careful layout, tiling and a precise finish.',
    meta: 'Bathroom renovation / 2026',
    category: 'Bathrooms',
    image: 'https://images.unsplash.com/photo-1771239048293-72abf673adb2',
    alt: 'Wimbledon bathroom renovation'
  },
  {
    title: 'Kingston Extension',
    copy: 'New living space tied back into the original house, with garden-facing glass and considered joinery.',
    meta: 'Extension / 2026',
    category: 'Extensions',
    image: 'https://images.unsplash.com/photo-1779314687592-7d64bea77e8a',
    alt: 'Kingston home extension'
  }
]

export const beforeAfter = [
  {
    title: 'Kitchen, Richmond',
    copy: 'A closed galley opened into one working room — cabinetry, worktops and lighting handled as a single sequence.',
    before: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4',
    after: 'https://images.unsplash.com/photo-1783125127024-3f3eda015db4',
    beforeAlt: 'Kitchen before renovation',
    afterAlt: 'Kitchen after renovation'
  },
  {
    title: 'Bathroom, Wimbledon',
    copy: 'Layout, waterproofing and fittings replaced together so the finished room feels considered rather than patched.',
    before: 'https://images.unsplash.com/photo-1778172884832-78a5de5ec3d2',
    after: 'https://images.unsplash.com/photo-1771239048293-72abf673adb2',
    beforeAlt: 'Bathroom before renovation',
    afterAlt: 'Bathroom after renovation'
  },
  {
    title: 'Living space, Kingston',
    copy: 'An extension connected to the original plan, so the new room belongs to the house rather than sitting beside it.',
    before: 'https://images.unsplash.com/photo-1778172884832-78a5de5ec3d2',
    after: 'https://images.unsplash.com/photo-1771888703723-01d85da1dae1',
    beforeAlt: 'Living space before renovation',
    afterAlt: 'Living space after renovation'
  }
]

export const faqs = [
  {
    q: 'How do I request a quotation?',
    a: 'Start with the project enquiry form and send the key details, location and any useful photos. We can then decide whether a site visit is the right next step.'
  },
  {
    q: 'Do you offer site visits?',
    a: 'For suitable projects, a site visit lets us understand the space, access, scope and practical details before preparing a quotation.'
  },
  {
    q: 'How long does a renovation take?',
    a: 'Timelines depend on scope, condition of the property and materials. We discuss expected duration before work begins and confirm the working schedule with you.'
  },
  {
    q: 'Do you coordinate plumbing and electrical work?',
    a: 'The intent is a coordinated renovation rather than leaving the client to manage every trade separately. Exact inclusions are stated clearly in each quotation.'
  },
  {
    q: 'How are deposits handled?',
    a: 'After a quotation is accepted, pay the agreed amount through Stripe Checkout — card (straight away) or Bacs Direct Debit from a UK bank account (typically 3–6 working days). Card details are never entered on this site. Refunds are explained on the refund policy page.'
  },
  {
    q: 'Which areas do you cover?',
    a: "TN serves selected parts of London and the surrounding area. Send your postcode with the enquiry and we'll confirm whether the project is within the current service area."
  }
]

export const quoteSteps = [
  { num: '1', title: 'Project details' },
  { num: '2', title: 'Scope & budget' },
  { num: '3', title: 'Your details' },
  { num: '4', title: 'Review & submit' }
]

export const quoteWorkTypes = [
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'bathroom', label: 'Bathroom' },
  { id: 'whole', label: 'Whole home' },
  { id: 'extension', label: 'Extension' },
  { id: 'other', label: 'Other' }
]

export const quoteGoals = [
  'Improve layout',
  'Add value',
  'Better storage',
  'Modernise finishes',
  'More natural light',
  'Repair & refurbish'
]

export const quoteStarts = ['As soon as possible', '1–3 months', '3–6 months', '6+ months', 'Flexible']

export const quoteBudgets = ['Under £25k', '£25k–£50k', '£50k–£100k', '£100k+', 'Not sure yet']

export const quoteProperties = ['House', 'Flat', 'Maisonette', 'Other']

export const quoteHeroPoints = [
  { title: 'Expert craftsmanship', copy: 'Finish held to a high standard' },
  { title: 'Fully insured', copy: 'Work covered throughout' },
  { title: 'On-time, on budget', copy: 'Scope agreed before we start' }
]

export const quoteTrust = [
  { title: 'Quality guaranteed', copy: 'Details checked before handover' },
  { title: 'Fully licensed', copy: 'Trades coordinated under one team' },
  { title: 'Clear quotations', copy: 'You know what has been agreed' },
  { title: 'Secure deposits', copy: 'Card or Bacs Direct Debit via Stripe' }
]
