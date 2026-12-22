/**
 * Profile, Hero, Navigation & Quick Links Data
 * --------------------------------------------
 * Edit this file to update your biography, profile photo, contact/social links,
 * or headline highlight cards.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.profile = {
  initials: 'NB',
  name: 'Nicholas P. Bira',
  credentials: 'PhD',
  fullTitle: 'Nicholas P. Bira, PhD',
  role: 'Founding Multiphysics Digital Twin & Computational Mechanics Lead',
  tagline: 'Entrepreneurial PhD Roboticist • Multiphysics Digital Twins, Hardware Systems & Simulation',
  location: 'New York City, NY',
  eyebrow: 'Summary & Biography',
  photo: {
    url: 'https://i.postimg.cc/wx4ppTtt/NYC-Photo-3.jpg',
    fallback: 'https://placehold.co/500x600/151f36/66d0c8?text=Nicholas+P.+Bira,+PhD',
    alt: 'Nicholas P. Bira, PhD'
  },
  bio: 'Entrepreneurial PhD roboticist with deep cross-disciplinary expertise in hardware systems, electromechanical design, simulation, and manufacturing. Founder and product leader with hands-on experience scaling from prototype to production. Proven ability to lead high-performing teams, secure funding through federal grants, and build technically complex products across robotics, magnetics, and education. Passionate about building bold, functional products that solve real-world problems.',
  links: {
    linkedin: 'https://www.linkedin.com/in/nicholasbira/',
    googleScholar: 'https://scholar.google.com/citations?user=-J8YrdAAAAAJ',
    igMakes: 'https://www.instagram.com/nick_makes_stuff/',
    igBakes: 'https://www.instagram.com/nick_bakes_stuff/'
  },
  highlights: [
    {
      value: '3.5+ yrs',
      label: 'Robotics Industry Experience',
      detail: 'Hardware systems, magnetics, simulation & product leadership',
      targetTab: 'experience',
      accent: 'teal'
    },
    {
      value: 'PhD & Postdoc',
      label: '9+ Years of Academic Research Experience',
      detail: 'OSU PhD & MS • Harvard Post-Doc • Mizzou BS (3.97, Summa Cum Laude)',
      targetTab: 'overview',
      scrollTarget: 'section-education',
      accent: 'blue'
    },
    {
      value: '17',
      label: 'Publications & Talks',
      detail: 'Peer-reviewed journals, ICRA/RoboSoft, patent-pending thesis',
      targetTab: 'publications',
      accent: 'gold'
    },
    {
      value: '16',
      label: 'Fellowships & Honors',
      detail: 'NSF GRFP, MIT Amgen Scholar, OMSI Fellow, Provost’s Fellow & IIF Grants',
      targetTab: 'publications',
      scrollTarget: 'section-awards',
      accent: 'teal'
    }
  ]
};
