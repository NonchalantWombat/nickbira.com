/**
 * Making, Social Feeds & Community Data
 * -------------------------------------
 * Adding a new Instagram post is as simple as adding its shortcode
 * (the part after /p/ in the Instagram URL) to `posts` below!
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.making = {
  autoplayIntervalMs: 2500,
  artGallery: {
    key: 'art',
    title: 'Manufacturing as Art and Sculpture',
    tagline: 'Cast Resin, Mold Making & Sculptural Fabrication',
    accent: 'blue',
    photos: [
      {
        src: 'assets/art/stained-glass-dice.webp',
        alt: 'Stained-glass black-framed translucent resin polyhedral dice set and skull coin'
      },
      {
        src: 'assets/art/jade-smoke-dice.webp',
        alt: 'Deep teal smoky jade resin polyhedral dice set and skull coin'
      },
      {
        src: 'assets/art/amber-swirl-dice.webp',
        alt: 'Warm amber swirled resin polyhedral dice set and skull coin'
      },
      {
        src: 'assets/art/blossom-mint-dice.webp',
        alt: 'Pink blossom swirled clear resin polyhedral dice set with mint numbering'
      },
      {
        src: 'assets/art/SoftRobotics_Learning_Kits.webp',
        alt: 'Soft robotics learning kits fabricated for education and prototyping'
      }
    ]
  },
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
