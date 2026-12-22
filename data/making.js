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
      period: 'SPARK Program • Ragon Institute, Cambridge, MA',
      text: '3D Printing Educator (with Dr. Sophia Liu, PI) – Developed and taught a 6-week Onshape CAD and 3D-printing curriculum for a dozen high school students, guiding them from foundational modeling (nametags, everyday objects) to designing, 3D-printing, and presenting cryo-storage vial well holders compatible with robotic storage systems and -80 °C freezers for Ragon Institute biologists',
      accent: 'blue'
    },
    {
      period: '2021 – Present • OSU & Harvard',
      text: 'Long-term mentoring, teaching, and advising of underrepresented minority undergraduate and graduate researchers in STEM (8 to date)',
      accent: 'teal'
    },
    {
      period: 'Sept – Dec 2023 • Boston & Cambridge',
      text: 'Organized soft robotics tabling events at MassRobotics STEM Day, Robot Block Party, and the Museum of Science with the Harvard BioDesign Lab (~10,000 individuals engaged)',
      accent: 'blue'
    },
    {
      period: '2023 • MIT',
      text: 'Team Mentor & Technology Specialist for high school students designing assistive devices in the MIT BWSI CRE[AT]E Challenge 2023',
      accent: 'teal'
    },
    {
      period: 'Spring 2023 • MIT Media Lab',
      text: 'Contributed to Junkyard Rave, a mixed-media hardware and AI-driven art installation hosted for several months in the MIT Media Lab',
      accent: 'gold'
    },
    {
      period: 'Ongoing • Studio & Shop Craft',
      text: 'Multidisciplinary hobby manufacturing and sculpture spanning woodworking, blacksmithing, metal casting, ceramics, laser cutting, CNC, silicone mold design, and resin casting',
      accent: 'gold'
    },
    {
      period: '2021 – 2023',
      text: 'Independent artisan and small-business owner crafting custom hand-made resin-cast tabletop dice and candles',
      accent: 'gold'
    },
    {
      period: 'February 2020 • KBVR',
      text: 'Featured guest on the Inspiration Dissemination research podcast & KBVR radio interview discussing soft robotics',
      accent: 'blue'
    },
    {
      period: '2019 – 2022 • Oregon State University',
      text: 'Graduate peer educator on 3D printing techniques and design considerations for 3D fabrication',
      accent: 'teal'
    },
    {
      period: '2019 – 2020 • Oregon State University',
      text: 'Chair of the Robotics Graduate Student Association, organizing graduate student activities',
      accent: 'blue'
    },
    {
      period: '2014 – 2019 • Missouri & Oregon',
      text: 'LEGO Robotics Weekend Camps, Columbia Independent School FLL Team Mentor, Head Programming & Performance Judge (Mizzou), and Research Judge (OSU)',
      accent: 'gold'
    },
    {
      period: 'Corvallis, OR • Collective Arts',
      text: 'Member of Seminarium (art & science demonstrations) and featured artist in Black Carbon, a collective art gallery about controlled forest burns',
      accent: 'teal'
    },
    {
      period: 'Oregon State University • KBVR',
      text: 'Actor and script writer for Tales from the Basement, a KBVR D&D YouTube series through Orange Media Group',
      accent: 'blue'
    }
  ]
};
