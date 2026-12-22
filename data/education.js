/**
 * Education & Academic Training Data
 * ----------------------------------
 * Add a new object to this array to display another degree, fellowship, or program.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.education = [
  {
    id: 'osu-phd',
    labelType: 'Degree',
    title: 'PhD & MS in Robotics',
    institution: 'Oregon State University',
    location: 'Corvallis, OR',
    dateLabel: 'Graduation: September 12, 2022',
    accent: 'teal',
    logo: 'https://i.postimg.cc/SxVbTZ55/Picture2.png',
    fallbackLogo: 'https://placehold.co/150x150/151f36/66d0c8?text=OSU+PhD',
    alt: 'Oregon State University PhD',
    details: [
      { label: 'Institution', value: 'Oregon State University, Corvallis, OR' },
      { label: 'PhD', value: 'September 12, 2022 (GPA: 3.84)', highlight: true },
      { label: 'PhD Thesis', value: 'Robotic Actuation and Control with Programmable, Field-Activated Material Systems', bold: true },
      { label: 'MS', value: 'March 12, 2019 — Electrorheological Fluid Valves and their Role in Soft Robotics' }
    ]
  },
  {
    id: 'harvard-postdoc',
    labelType: 'Appointment',
    title: 'Post-Doctoral Research Fellow',
    institution: 'Harvard University',
    location: 'Cambridge, MA',
    dateLabel: 'Term: Feb 2023 – Feb 2024',
    accent: 'blue',
    logo: 'https://i.postimg.cc/256RPQN5/Picture3.png',
    fallbackLogo: 'https://placehold.co/150x150/151f36/8eb7ff?text=Harvard',
    alt: 'Harvard University Logo',
    details: [
      { label: 'Institution', value: 'Harvard University, Cambridge, MA' },
      { label: 'Term', value: 'Feb 2023 – Feb 2024' },
      {
        label: 'Focus',
        value: 'Soft robotics systems, educational toolkits, and co-teaching rapid hardware product development to Harvard MBA students',
        bold: true
      }
    ]
  },
  {
    id: 'mizzou-bs',
    labelType: 'Degree',
    title: 'BS in Biological Engineering',
    institution: 'University of Missouri',
    location: 'Columbia, MO',
    dateLabel: 'Graduation: May 14, 2017',
    accent: 'gold',
    logo: 'https://i.postimg.cc/g2GPK9M8/Picture1.png',
    fallbackLogo: 'https://placehold.co/150x150/151f36/d8b36c?text=Mizzou+BS',
    alt: 'University of Missouri BS',
    details: [
      { label: 'Minor', value: 'Computational Neuroscience' },
      { label: 'Institution', value: 'University of Missouri, Columbia, MO' },
      { label: 'Graduation', value: 'May 14, 2017' },
      { label: 'Final GPA', value: '3.97', highlight: true },
      { label: 'Honors', value: 'Summa Cum Laude', highlight: true, accent: 'gold' }
    ]
  },
  {
    id: 'mit-training',
    labelType: 'Training',
    title: 'Amgen Scholar REU & NSF I-Corps',
    institution: 'Massachusetts Institute of Technology (MIT)',
    location: 'Cambridge, MA',
    dateLabel: 'Terms: Summer 2016 & Spring 2023',
    accent: 'teal',
    logo: 'https://i.postimg.cc/50PZbntj/logo-colors-BG-mit-red.png',
    fallbackLogo: 'https://placehold.co/150x150/151f36/66d0c8?text=MIT',
    alt: 'Massachusetts Institute of Technology Logo',
    details: [
      { label: 'Institution', value: 'Massachusetts Institute of Technology (MIT), Cambridge, MA' },
      { label: 'Terms', value: 'Summer 2016 & Spring 2023' },
      {
        label: 'Focus',
        value: 'Exoskeleton gait perturbation research, imaging analysis, and regional NSF I-Corps entrepreneurship training',
        bold: true
      }
    ]
  }
];
