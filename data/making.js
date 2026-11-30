/**
 * Making, Social Feeds & Community Data
 * -------------------------------------
 * Adding a new Instagram post is as simple as adding its shortcode
 * (the part after /p/ in the Instagram URL) to `posts` below!
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.making = {
  autoplayIntervalMs: 2500,
  channels: {
    makes: {
      key: 'makes',
      handle: '@nick_makes_stuff',
      profileUrl: 'https://www.instagram.com/nick_makes_stuff/',
      tagline: 'Digital Fabrication, 3D Printing, CNC & Hardware',
      shortTagline: 'Digital Fabrication & Hardware',
      accent: 'teal',
      posts: [
        'DfKXOhCIaWr',
        'C1Uo2c0uYRa',
        'DdtTAD0EeBF',
        'DfQQq1gveRQ',
        'DfKJMpqIdnr',
        'Ddqx86YReyq',
        'DMdQVcbsAr7'
      ]
    },
    bakes: {
      key: 'bakes',
      handle: '@nick_bakes_stuff',
      profileUrl: 'https://www.instagram.com/nick_bakes_stuff/',
      tagline: 'Artisanal Baking, Sourdough & Culinary Craft',
      shortTagline: 'Artisanal Baking & Culinary Craft',
      accent: 'gold',
      posts: [
        'DZnIgJ9Ea-b',
        'DbahOz4lZ0k',
        'DZm8J8uEYOE',
        'DfCaJgBkf2q',
        'DfCZiwIESSW',
        'DdWILnCkStq',
        'DZnIA4LEROI'
      ]
    }
  },
  volunteering: [
    {
      period: '2021 – Present',
      text: 'Mentored underrepresented minority students (2021 – Present)',
      accent: 'teal'
    },
    {
      period: '2023 • Boston & Cambridge',
      text: 'MassRobotics STEM events and Museum of Science engagements (2023)',
      accent: 'blue'
    },
    {
      period: '2021 – 2023',
      text: 'Independent Artisan, resin-cast dice and candles independent business (2021–2023)',
      accent: 'gold'
    },
    {
      period: '2019 – 2020 • Oregon State University',
      text: 'Chair of Robotics Graduate Student Association (2019–2020)',
      accent: 'teal'
    },
    {
      period: '2015 – 2019',
      text: 'LEGO Robotics Camps, CIS FLL Team Mentor (2015 – 2019) – Mentor, Judge educator for various LEGO robotics competitions and camps',
      accent: 'blue'
    },
    {
      period: 'Collective Arts',
      text: 'Artist in collective art gallery, Black Carbon',
      accent: 'gold'
    }
  ]
};
