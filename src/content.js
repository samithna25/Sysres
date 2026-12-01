// ============================================================
// ALL TEXT BELOW IS DUMMY CONTENT. Replace it with your own.
// Nav links point to separate pages (/projects etc.). Those
// pages don't exist yet; add them later (e.g. with react-router).
// ============================================================
export const site = {
  name: 'SysRes - System Research Group',
  tagline: 'Building the Foundations of Intelligent Computing.',
  intro:
    'At UCSC, we explore how operating systems and computer networks can be made faster, more reliable, secure, and scalable. Combining theory with hands-on systems research, we work with academia and industry to turn ideas into practical solutions for everyday computing.',
  address: 'University of Colombo School of Computing, UCSC Building Complex, 35 ,Reid Avenue, Colombo 7, SRI LANKA',
  email: 'info[at]ucsc.cmb.ac.lk',
  phone: '+94 -11- 2581245/ 7',
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Publications', href: '/publications' },
  { label: 'Projects', href: '/projects' },
  { label: 'Team', href: '/team' },
  { label: 'Contact Us', href: '/contact' },
]

export const socialLinks = [
  { label: 'Google Scholar', href: '#' },
  { label: 'GitHub', href: '#' },
]

export const team = {
  principalInvestigator: {
    name: 'Dr. D. A. S. Atukorale',
    role: 'Principal Investigator',
    position: 'Director & Senior Lecturer, University of Colombo School of Computing (UCSC)',
    image: '/aja.jpg',
    bio: [
      'Ajantha Atukorale received his B.Sc. Degree with first-class honors in Computer Science from the University of Colombo, Sri Lanka, in 1995, and obtained his Ph.D. in Neural Pattern Recognition from the University of Queensland, Australia, in 2002.',
      'Currently, Dr. Atukorale serves as a Senior Lecturer and the Director at the University of Colombo School of Computing (UCSC), where he teaches across undergraduate and postgraduate programs.',
      'Beyond his academic work, he has been a Council Member of the Computer Society of Sri Lanka (CSSL) since 2013/2014, served as President of CSSL for 2023 and 2024, and currently serves as a Vice President of the Organisation of Professional Associations (OPA) of Sri Lanka.',
    ],
  },
  members: [
    {
      name: 'Dr. Chamath Keppitiyagama',
      role: 'Senior Lecturer',
      qualifications: 'B.Sc. (Col), M.Sc. (British Columbia, Canada), Ph.D. (British Columbia, Canada), MIEEE',
      image: '/cik.jpg',
    },
    {
      name: 'Dr. Tharindu Wijethilake',
      role: 'Senior Lecturer',
      qualifications: 'BIT, MSc in Computer Science, PhD, MBCS, MCS(SL)',
      image: '/tnb.jpg',
    },
  ],
}
