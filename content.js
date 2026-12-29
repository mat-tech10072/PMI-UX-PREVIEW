/* Plowshares Ministries International — structured frontend content.
   Content is kept apart from presentation (app.js renders it; pages.css styles it) so that a future CMS can
   supply the same shapes. Nothing here is sent anywhere.

   INTEGRITY RULE: PMI has not yet supplied approved copy, names, dates, figures, contact details or photography.
   Every organisational statement below is PROVISIONAL placeholder wording and is labelled as such on screen.
   Scripture quotations are from the King James Version (public domain). */
window.PMI_CONTENT = {
  /* Illustrative photographs (CC0, via Wikimedia Commons; provenance in assets/illustrative/PROVENANCE.md).
     None shows PMI people, places or activity. Each is labelled "Illustrative image" on screen.
     h = pixel height of the 1600px-wide derivative. */
  images: {
    'open-bible': { h: 1067, alt: 'Illustrative photograph: an open Bible lying on a wooden surface.' },
    'bible-outdoors': { h: 1142, alt: 'Illustrative photograph: an open Bible on a weathered bench among fallen leaves.' },
    'bible-on-pew': { h: 1068, alt: 'Illustrative photograph: an open Bible resting on a wooden bench in soft light.' },
    'bible-in-field': { h: 1067, alt: 'Illustrative photograph: a person, seen from the shoulders down, holding a Bible in a field at sunset.' },
    'cupped-hands-shoots': { h: 1067, alt: 'Illustrative photograph: two cupped hands holding fresh green shoots.' },
    'field-sunrise': { h: 1067, alt: 'Illustrative photograph: the sun rising over a planted field.' },
    'hands-candle': { h: 1067, alt: 'Illustrative photograph: two hands holding a lit candle in a glass jar.' },
    'path': { h: 900, alt: 'Illustrative photograph: a footpath leading through open parkland.' },
    'sunlight-trees': { h: 1067, alt: 'Illustrative photograph: morning sunlight breaking through trees.' }
  },
  site: {
    name: 'Plowshares Ministries International',
    shortName: 'PMI',
    wordmark: ['Plowshares', 'Ministries'],
    provisionalNotice: 'Provisional frontend content: replace all statements and media with approved PMI material before launch.',
    photoLabel: 'Authorized PMI photography required',
    // Representative photography used only so the image-led layout can be judged. Never presented as PMI activity.
    illustrativeLabel: 'Illustrative image',
    pending: 'To be confirmed by PMI'
  },

  nav: [
    { route: '/', label: 'Home' },
    { route: '/our-story', label: 'Our Story' },
    { route: '/mission-in-focus', label: 'Mission in Focus' },
    { route: '/mission-in-action', label: 'Mission in Action' },
    { route: '/lives-transformed', label: 'Lives Transformed' },
    { route: '/get-involved', label: 'Get Involved' },
    { route: '/contact', label: 'Contact Us' }
  ],

  footer: {
    subscribeEyebrow: 'Stay connected',
    subscribeHeading: 'Get newsletters and stay spiritually updated with our programs.',
    about: 'Frontend preview only. Approved PMI identity, contact details and social links are still required.',
    status: 'All displayed organisational content is provisional pending owner approval.',
    watermark: 'Plowshares Ministries International'
  },

  pages: {
    '/': {
      title: 'Home',
      description: 'Plowshares Ministries International — transforming lives and advancing God’s mission.',
      hero: { heading: 'Transforming lives. Advancing God\'s mission.', intro: 'A provisional introduction to PMI, awaiting approved mission language and authorized ministry photography.', cta: { label: 'Explore our mission', route: '/mission-in-focus' } },
      focus: { eyebrow: 'Mission in focus', heading: 'A thoughtful place for the ministry’s real vision.', lede: 'Use this editorial frame for approved mission, purpose, calling and faith language. It prioritizes clarity and space over generic promotion.', subEyebrow: 'A considered foundation', subHeading: 'Begin with what matters most.', body: 'PMI’s approved spiritual purpose and direction can live here in a focused, readable introduction.', link: { label: 'Discover our mission', route: '/mission-in-focus' } },
      action: { eyebrow: 'Mission in action', heading: 'Designed for the work, wherever it leads.', lede: 'Programme cards remain intentionally general until PMI confirms its active ministries and supplies authorized imagery.', cards: ['Ministry programme', 'Community pathway', 'Growing together'], cardBody: 'Approved programme detail and imagery will be added here.', link: { label: 'Explore our ministries', route: '/mission-in-action' } },
      story: { eyebrow: 'Our story', heading: 'Identity grows clearer when its story is told with care.', body: 'A narrative entry point for the founding inspiration, journey and future direction supplied by Plowshares Ministries International.', link: { label: 'Discover our story', route: '/our-story' } },
      lives: { eyebrow: 'Lives transformed', heading: 'Authentic stories make impact visible.', lede: 'Testimonials and outcomes will only appear here after PMI provides verified source material and publishing approval.', cta: { label: 'Read their stories', route: '/lives-transformed' } },
      happening: { eyebrow: 'What\'s happening', heading: 'Updates, programmes and announcements.', lede: 'No events or dates are displayed until they are verified. This section is ready for a future approved news and activity feed.', status: 'Current updates are being prepared.', link: { label: 'Explore our activities', route: '/mission-in-action#news' } },
      cta: { heading: 'Be part of the mission.', primary: { label: 'Get involved', route: '/get-involved' }, secondary: { label: 'Contact us', route: '/contact' } }
    },

    '/our-story': {
      title: 'Our Story',
      description: 'The identity, founding story, name and journey of Plowshares Ministries International.',
      hero: { eyebrow: 'Our story', word: 'Our Story', statement: 'A story that is still being carefully told.', intro: 'This page is prepared for the approved founding story, inspiration, history and leadership of Plowshares Ministries International.' },
      sections: [
        { id: 'who-we-are', label: 'Who We Are' }, { id: 'founding-story', label: 'Our Founding Story' }, { id: 'the-name', label: 'Meaning Behind Plowshares' },
        { id: 'journey', label: 'Our Journey and Milestones' }, { id: 'founders', label: 'Our Founders' }, { id: 'leadership', label: 'Our Leadership' }, { id: 'looking-ahead', label: 'Looking Ahead' }
      ],
      who: { eyebrow: 'Who we are', statement: 'An identity statement belongs here: one or two sentences, in PMI’s own words, about who the ministry is and whom it serves.', paragraphs: ['This opening passage is reserved for PMI’s approved description of itself. It should read as a welcome: plain, warm and specific to the people and places the ministry serves.', 'A second short paragraph can describe how the ministry works day to day and what a newcomer can expect. No organisational facts are shown until PMI supplies them.'] },
      founding: { eyebrow: 'Our founding story', heading: 'How it began.', paragraphs: ['The founding story will be told here as a long-form narrative: the circumstances, the conviction and the first steps that brought the ministry into being.', 'Dates, places and people will be added only from PMI’s own account. The layout is paced for roughly four to six paragraphs of reading, with a single strong photograph alongside.', 'Until then this text marks the length and rhythm of the passage, not its content.'] },
      name: { eyebrow: 'Meaning behind Plowshares', heading: 'Swords into plowshares.', scripture: { text: 'And they shall beat their swords into plowshares, and their spears into pruninghooks: nation shall not lift up sword against nation, neither shall they learn war any more.', ref: 'Isaiah 2:4 (KJV)' }, also: 'The same promise is repeated in Micah 4:3.', paragraphs: ['In Scripture the plowshare is the blade of a plough: a tool that opens the ground for seed. The prophets picture weapons being reforged into such tools, an image of conflict giving way to cultivation and peace.', 'PMI’s own account of why this name was chosen, and what it means for the ministry’s work, will be added here once supplied.'] },
      journey: { eyebrow: 'Our journey and milestones', heading: 'A timeline that waits for verified dates.', lede: 'Milestones are shown only when they are confirmed. The entries below demonstrate the layout and carry no historical claim.', items: [{ when: 'Year', title: 'Founding milestone', body: 'The beginning of the ministry, described in one or two sentences.' }, { when: 'Year', title: 'First major step', body: 'An early development that shaped the ministry’s direction.' }, { when: 'Year', title: 'Growth milestone', body: 'A point at which the work widened or deepened.' }, { when: 'Today', title: 'The present chapter', body: 'Where the ministry stands now, in its own words.' }] },
      founders: { eyebrow: 'Our founders', heading: 'The people who began the work.', lede: 'Founder profiles require approved names, roles, biographies and consented portraits. None is shown until supplied.', people: [{ name: 'Founder name', role: 'Role to be confirmed', bio: 'A short approved biography of around sixty words will appear here, alongside a consented portrait.' }, { name: 'Founder name', role: 'Role to be confirmed', bio: 'A short approved biography of around sixty words will appear here, alongside a consented portrait.' }] },
      leadership: { eyebrow: 'Our leadership', heading: 'Those who serve and lead today.', lede: 'The leadership directory is ready for approved names and roles.', people: [{ name: 'Leader name', role: 'Role to be confirmed' }, { name: 'Leader name', role: 'Role to be confirmed' }, { name: 'Leader name', role: 'Role to be confirmed' }, { name: 'Leader name', role: 'Role to be confirmed' }] },
      ahead: { eyebrow: 'Looking ahead', heading: 'What comes next.', body: 'A closing passage for PMI’s future aspirations: where the ministry believes it is being led, and how others can walk with it.', cta: { label: 'Mission in focus', route: '/mission-in-focus' }, ctaHeading: 'Continue into the mission.' }
    },

    '/mission-in-focus': {
      title: 'Mission in Focus',
      description: 'The biblical foundation, vision, mission, statement of faith and core values of Plowshares Ministries International.',
      hero: { eyebrow: 'Mission in focus', word: 'Mission', serif: 'in Focus', intro: 'A dedicated space for PMI’s approved biblical foundation, vision, mission, core values and statement of faith.' },
      sections: [
        { id: 'biblical-foundation', label: 'Biblical Foundation' }, { id: 'vision', label: 'Our Vision' }, { id: 'mission', label: 'Our Mission' }, { id: 'purpose', label: 'Our Purpose and Calling' },
        { id: 'statement-of-faith', label: 'Statement of Faith' }, { id: 'core-values', label: 'Our Core Values' }, { id: 'objectives', label: 'Strategic Ministry Objectives' }
      ],
      foundation: { eyebrow: 'Biblical foundation', heading: 'Rooted in Scripture.', lede: 'The passages below are a provisional selection to show how Scripture will be presented. PMI will confirm its own foundational texts.', lead: { text: 'And they shall beat their swords into plowshares, and their spears into pruninghooks.', ref: 'Isaiah 2:4 (KJV)' }, verses: [{ text: 'Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.', ref: 'Matthew 28:19 (KJV)' }, { text: 'He hath shewed thee, O man, what is good; and what doth the Lord require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?', ref: 'Micah 6:8 (KJV)' }] },
      vision: { eyebrow: 'Our vision', text: 'PMI’s approved vision statement will be set here: a single, memorable sentence about the future the ministry is working toward.' },
      mission: { eyebrow: 'Our mission', text: 'PMI’s approved mission statement will be set here: a clear sentence about what the ministry does, for whom, and why.' },
      purpose: { eyebrow: 'Our purpose and calling', heading: 'Why the ministry exists.', paragraphs: ['This passage is reserved for PMI’s account of its purpose and calling: the conviction behind the work and the people it is called to serve.', 'It is paced for two or three short paragraphs. The wording will come from PMI; nothing here describes the ministry’s actual calling.'] },
      faith: { eyebrow: 'Statement of faith', heading: 'What we believe.', lede: 'The headings below are a neutral framework. The statements themselves will be published only from PMI’s approved text.', items: ['The Scriptures', 'God', 'Jesus Christ', 'The Holy Spirit', 'Salvation', 'The Church', 'Mission'], itemBody: 'PMI’s approved statement on this subject, with its Scripture references, will appear here.' },
      values: { eyebrow: 'Our core values', heading: 'The convictions that shape the work.', lede: 'Value names and descriptions will be supplied by PMI.', count: 6, itemTitle: 'Core value', itemBody: 'Name and a one-sentence description to be supplied.' },
      objectives: { eyebrow: 'Strategic ministry objectives', heading: 'A framework awaiting PMI’s confirmed priorities.', lede: 'The categories below do not claim active programmes. They provide a structured home for future approved objectives.', items: ['Spiritual purpose', 'Community contribution', 'Future direction'], status: 'To be approved' },
      next: { eyebrow: 'From conviction to practice', heading: 'See the mission in action.', body: 'Belief becomes visible in the work. Continue to the ministry areas, projects and activities.', cta: { label: 'Mission in action', route: '/mission-in-action' } }
    },

    '/mission-in-action': {
      title: 'Mission in Action',
      description: 'Ministry areas, projects, news and upcoming activities of Plowshares Ministries International.',
      hero: { eyebrow: 'Mission in action', heading: 'Purpose made present in the world.', intro: 'The programme framework below is provisional and must be replaced with confirmed PMI ministry areas and activities.' },
      sections: [
        { id: 'overview', label: 'Ministry Overview' }, { id: 'evangelism', label: 'Evangelism and Outreach' }, { id: 'community-development', label: 'Community Development' }, { id: 'discipleship', label: 'Discipleship and Spiritual Growth' },
        { id: 'youth', label: 'Youth Ministry' }, { id: 'family', label: 'Family and Community Ministry' }, { id: 'missions', label: 'Local and International Missions' }, { id: 'projects', label: 'Projects and Initiatives' }, { id: 'news', label: 'News and Upcoming Activities' }
      ],
      overview: { eyebrow: 'Ministry overview', heading: 'Six proposed ministry areas, one mission.', lede: 'These areas come from the approved site structure. They are proposed categories, not statements of PMI’s current operational programmes.', status: 'Proposed ministry area' },
      areas: [
        { id: 'evangelism', title: 'Evangelism and Outreach', body: 'A place to describe how the ministry shares the gospel and reaches beyond its own walls, once PMI confirms the work and supplies photography.' },
        { id: 'community-development', title: 'Community Development', body: 'A place to describe practical service alongside communities, with confirmed locations, partners and outcomes.' },
        { id: 'discipleship', title: 'Discipleship and Spiritual Growth', body: 'Teaching, study and formation, described in PMI’s own words.' },
        { id: 'youth', title: 'Youth Ministry', body: 'Work with and for young people, shown only with appropriate consent.' },
        { id: 'family', title: 'Family and Community Ministry', body: 'Support for households and neighbourhood life.' },
        { id: 'missions', title: 'Local and International Missions', body: 'A place to present where the ministry serves, near and far. No locations are named until PMI confirms them.' }
      ],
      projects: { eyebrow: 'Projects and initiatives', heading: 'Specific work, presented when it is confirmed.', lede: 'Each project row will carry a title, a place, a status and a link to its story.', items: [{ title: 'Project title', meta: 'Location to be confirmed', status: 'Awaiting details' }, { title: 'Project title', meta: 'Location to be confirmed', status: 'Awaiting details' }, { title: 'Project title', meta: 'Location to be confirmed', status: 'Awaiting details' }] },
      news: { eyebrow: 'News and upcoming activities', heading: 'What is happening.', lede: 'No events or dates are displayed until they are verified.', empty: 'No dated activities are published yet.', sampleLabel: 'Sample layout', samples: [{ day: '00', month: 'Mon', title: 'Activity title', meta: 'Time and place to be confirmed' }, { day: '00', month: 'Mon', title: 'Activity title', meta: 'Time and place to be confirmed' }] },
      cta: { heading: 'Help shape the next step.', primary: { label: 'Get involved', route: '/get-involved' } }
    },

    '/lives-transformed': {
      title: 'Lives Transformed',
      description: 'Testimonies, community stories and verified impact of Plowshares Ministries International.',
      hero: { eyebrow: 'Lives transformed', heading: 'The most meaningful stories belong to people.', intro: 'This page is reserved for authentic, approved testimony, community impact and documented ministry outcomes.' },
      sections: [
        { id: 'impact', label: 'Our Impact' }, { id: 'testimonies', label: 'Personal Testimonies' }, { id: 'community-stories', label: 'Community Transformation Stories' },
        { id: 'achievements', label: 'Ministry Achievements' }, { id: 'completed-projects', label: 'Completed Projects' }, { id: 'media', label: 'Photo and Video Stories' }
      ],
      impact: { eyebrow: 'Our impact', heading: 'Impact with integrity.', lede: 'Figures appear here only when they are verified and sourced. Until then each indicator shows a dash, not an estimate.', indicators: ['Indicator to be defined', 'Indicator to be defined', 'Indicator to be defined', 'Indicator to be defined'], note: 'Verified figure pending' },
      testimonies: { eyebrow: 'Personal testimonies', heading: 'Told in their own words.', lede: 'Testimony should be true, specific and shared with care. No account is shown without the person’s consent.', items: [{ quote: 'A first-person testimony of two or three sentences will be set here, in the speaker’s own words.', by: 'Name withheld until consent is given' }, { quote: 'A second testimony will sit here, chosen to show a different part of the ministry’s work.', by: 'Name withheld until consent is given' }] },
      community: { eyebrow: 'Community transformation stories', heading: 'Change that a whole community can see.', lede: 'Longer documentary stories, each with photography, a place and a period of time.', items: [{ title: 'Community story title', body: 'A summary of around forty words introducing the place, the people and what changed.' }, { title: 'Community story title', body: 'A summary of around forty words introducing the place, the people and what changed.' }] },
      achievements: { eyebrow: 'Ministry achievements', heading: 'What has been accomplished.', items: ['Achievement to be documented', 'Achievement to be documented', 'Achievement to be documented'], status: 'Awaiting record' },
      completed: { eyebrow: 'Completed projects', heading: 'Finished work, with its evidence.', items: ['Completed project title', 'Completed project title'], status: 'Awaiting record' },
      media: { eyebrow: 'Photo and video stories', heading: 'Seen and heard.', lede: 'A gallery for documentary photography and short films. Video playback is not enabled in this preview.', videoLabel: 'Video story — playback not enabled in this preview' },
      cta: { heading: 'Find a way to participate.', primary: { label: 'Get involved', route: '/get-involved' } }
    },

    '/get-involved': {
      title: 'Get Involved',
      description: 'Volunteer, partner, pray with and support Plowshares Ministries International.',
      hero: { eyebrow: 'Get involved', heading: 'There is a place to take part.', intro: 'A thoughtful participation space for approved volunteer, partnership, prayer and support pathways.' },
      sections: [{ id: 'join', label: 'Join the Mission' }, { id: 'volunteer', label: 'Volunteer Opportunities' }, { id: 'partner', label: 'Become a Partner' }, { id: 'prayer', label: 'Prayer Support' }, { id: 'support', label: 'Support Our Mission' }],
      join: { eyebrow: 'Join the mission', heading: 'Four ways to walk with us.', lede: 'Each pathway leads to practical next steps once PMI confirms availability and contact arrangements.', paths: [{ id: 'volunteer', kicker: 'Give your time', title: 'Volunteer', body: 'Serve alongside the ministry.' }, { id: 'partner', kicker: 'Work together', title: 'Partner', body: 'Churches and organisations.' }, { id: 'prayer', kicker: 'Stand with us', title: 'Pray', body: 'Pray for the work and its people.' }, { id: 'support', kicker: 'Resource the work', title: 'Support', body: 'Learn how to give.' }] },
      volunteer: { eyebrow: 'Volunteer opportunities', heading: 'Offer your time and skill.', lede: 'Choose the areas that interest you. The list is illustrative; PMI will confirm real opportunities.', interests: ['Outreach', 'Community projects', 'Teaching and discipleship', 'Youth', 'Family support', 'Practical and technical help'], formTitle: 'Register your interest' },
      partner: { eyebrow: 'Become a partner', heading: 'Shared work goes further.', paragraphs: ['This section will describe how churches, organisations and individuals can partner with PMI: what partnership involves and how it is agreed.', 'Partnership terms and contacts will be added from PMI’s approved material.'], points: ['Partnership types to be confirmed', 'What partners can expect', 'How to begin a conversation'], cta: { label: 'Start a conversation', route: '/contact?type=ministry#form' } },
      prayer: { eyebrow: 'Prayer support', heading: 'Pray with us.', lede: 'Prayer points will be published here by PMI. You will also be able to share a prayer request.', points: ['Prayer point to be supplied', 'Prayer point to be supplied', 'Prayer point to be supplied'], formTitle: 'Share a prayer request' },
      support: { eyebrow: 'Support our mission', heading: 'Resourcing the work.', body: 'Information about giving will be published here when PMI has approved it. No payments can be made through this preview and no financial details are collected.', points: ['Approved giving information pending', 'No online transactions in this preview'], cta: { label: 'Ask about supporting', route: '/contact?type=general#form' } },
      formNotice: 'This form is a non-submitting frontend prototype. It does not transmit or store information.'
    },

    '/contact': {
      title: 'Contact Us',
      description: 'Contact Plowshares Ministries International.',
      hero: { eyebrow: 'Contact us', word: 'Get in', serif: 'Touch', intro: 'Questions, enquiries and introductions are welcome. Confirmed contact details will be published here by PMI.' },
      sections: [{ id: 'enquiries', label: 'General and Ministry Enquiries' }, { id: 'form', label: 'Contact Form' }, { id: 'details', label: 'Office, Telephone, Email, Post and Hours' }, { id: 'map', label: 'Location Map' }, { id: 'social', label: 'Social Media Channels' }],
      enquiries: [{ type: 'general', title: 'General enquiries', body: 'Questions about the ministry, visiting, or anything you are unsure where to send.' }, { type: 'ministry', title: 'Ministry enquiries', body: 'Partnership, invitations, programme and pastoral matters.' }],
      form: { eyebrow: 'Contact form', heading: 'Send a message.', notice: 'This form is a non-submitting frontend prototype. It checks your entries but does not transmit or store anything.', types: [['general', 'General enquiry'], ['ministry', 'Ministry enquiry']] },
      details: { eyebrow: 'Find and reach us', heading: 'Contact details.', items: [{ id: 'office', label: 'Office location' }, { id: 'telephone', label: 'Telephone' }, { id: 'email', label: 'Email' }, { id: 'postal', label: 'Postal address' }, { id: 'hours', label: 'Office hours' }] },
      map: { eyebrow: 'Location map', heading: 'Where to find us.', status: 'Location to be confirmed', note: 'A map will be shown once the office address is confirmed. No location is implied by this placeholder.' },
      social: { eyebrow: 'Social media channels', heading: 'Follow the work.', note: 'Channel links will be added when PMI supplies its official accounts.', slots: 3 }
    }
  }
};
