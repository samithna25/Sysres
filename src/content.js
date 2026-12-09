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

export const publications = [
  {
    title: 'An Evaluation of Multipath Tcp with Highly Assymetric Subflows',
    authors: 'Dinendra Bandara Karunarathne, Tharindu Wijethilake, Chamath Keppitiyagama',
    venue: 'International Journal on Advances in ICT for Emerging Regions (ICTer), Vol. 17, Issue 1, pp. 56–65',
    year: '2024',
    summary:
      'Analyzes Multipath TCP (MPTCP) behavior under highly asymmetric subflow bandwidth and latency using a Mininet testbed, and designs and evaluates Linux kernel scheduling algorithms to mitigate suboptimal performance.',
    url: 'https://journal.icter.org/index.php/ICTer/article/view/515',
  },
  {
    title: 'Telltale Twin: Mutual Information in Multipath TCP Subflows',
    authors: 'Tharindu Wijethilake, Chamath Keppitiyagama, Sachintha Pitigala, Kasun De Zoysa',
    venue: 'International Journal on Advances in ICT for Emerging Regions (ICTer), Vol. 18, Issue 1, pp. 1–8',
    year: '2025',
    summary:
      'Investigates the correlation between data flow characteristics across Multipath TCP (MPTCP) subflows using Mininet experiments, demonstrating that network information of an unseen subflow can be inferred by observing another subflow.',
    url: 'https://reference-global.com/article/10.4038/icter.v18i1.7285',
  },
  {
    title:
      'Telltale Twin-Predicting Latency of Unseen Subflow of Multipath Transmission Control Protocol Using Machine Learning',
    authors:
      'Tharindu Wijethilake, Sachintha Pitigala, Chinthanie Weerakoon, Chamath Keppitiyagama, Kasun De Zoysa',
    venue: '6th International Conference on Advancements in Computing (ICAC), pp. 79–84, IEEE',
    year: '2024',
    summary:
      'Predicts the latency class of an unseen Multipath TCP (MPTCP) subflow from an observed subflow by evaluating six data-flow encodings across five machine learning techniques.',
    url: 'https://ieeexplore.ieee.org/abstract/document/10850971',
  },
]

export const projects = [
  {
    title: 'Improving Low-Level Isolation of Containers: Leveraging Microkernel Design',
    summary:
      'Investigates how microkernel architectures and isolated user-space servers can strengthen low-level container isolation—such as file system separation—compared to shared monolithic Linux kernels.',
    tags: ['Containers', 'Microkernels', 'Systems Security'],
    url: 'https://scholar.google.com/scholar?oi=bibs&cluster=13553148464177094126&btnI=1&hl=en',
  },
  {
    title: 'Improving the Isolation in Unikernels by Leveraging Microkernel Design',
    summary:
      'Explores applying microkernel-inspired modularity and compartmentalization to unikernels, strengthening internal memory and fault isolation while preserving lightweight performance.',
    tags: ['Unikernels', 'Microkernels', 'Isolation'],
    url: 'https://scholar.google.com/scholar?oi=bibs&cluster=14001089888647539954&btnI=1&hl=en',
  },
  {
    title: 'Improving Low-Level Isolation of Containers Inside Microkernel',
    summary:
      'Examines executing containerized workloads on a microkernel foundation with capability-based access control and isolated user-space servers to shrink the trusted computing base.',
    tags: ['Containers', 'Microkernels', 'Operating Systems'],
    url: 'https://scholar.google.com/scholar?oi=bibs&cluster=1934710908953013870&btnI=1&hl=en',
  },
  {
    title: 'User-space Multipath TCP performance analysis',
    summary:
      'Evaluates the throughput, latency, and overhead trade-offs of running Multipath TCP (MPTCP) in user space compared with native kernel-space implementations.',
    tags: ['Networking', 'MPTCP', 'Performance'],
    url: 'https://scholar.google.com/scholar?oi=bibs&cluster=5149968164194636265&btnI=1&hl=en',
  },
  {
    title:
      'Scheduling Multipath Transmission Control Protocol To Improve The Throughput On Highly Asymmetric Links',
    researcher: 'J.R.M. Dinendra Bandara Karunarathne',
    summary:
      'Investigates packet scheduling in Multipath TCP (MPTCP) to mitigate out-of-order delivery and receive-buffer blocking when operating over highly asymmetric links.',
    tags: ['Networking', 'MPTCP', 'Scheduling'],
  },
  {
    title:
      'Towards Fault-Tolerant Hierarchical SDN: Formalizing the Autonomy Boundary of Local Controller-Managed Switches under Synchronization Failures',
    researcher: 'P. M. Y. Pushpakumara',
    summary:
      'Formalizes the autonomy boundaries of local controller-managed switches in hierarchical Software-Defined Networks to sustain fault-tolerant operation during synchronization failures.',
    tags: ['SDN', 'Fault Tolerance', 'Distributed Control'],
  },
  {
    title: 'Adaptive Padding Defense for Website Fingerprinting Attack in QUIC',
    researcher: 'K.A.A. Wanigarathne',
    summary:
      'Explores adaptive traffic-padding defenses within the QUIC transport protocol to counter website fingerprinting attacks.',
    tags: ['QUIC', 'Network Security', 'Privacy'],
  },
  {
    title: 'Shell Interface on an Experimental Microkernel based Operating System',
    researcher: 'M.A.N.T. Marasinghe',
    summary:
      'Designs and implements a user-space command-line shell interface for interacting with an experimental microkernel-based operating system.',
    tags: ['Microkernels', 'Operating Systems', 'Shell'],
  },
  {
    title: 'Performance on Virtualization Environments with Virtual TAP',
    researcher: 'Supun Chandrajith Senanayake',
    summary:
      'Evaluates network and system performance across virtualization environments utilizing Virtual TAP interfaces.',
    tags: ['Virtualization', 'Virtual TAP', 'Performance'],
  },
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
  advisors: [
    { name: 'Wathsala Vithanage', role: 'Advisor', image: '/wts.jpg' },
    { name: 'Deependra Ariyadewa', role: 'Advisor', image: '/dep.jpg' },
    { name: 'Udayanga Wickramasinghe', role: 'Advisor', image: '/udw.jpg' },
  ],
  researchers: [
    { name: 'J.R.M. Dinendra Bandara Karunarathne', role: 'Researcher' },
    { name: 'P. M. Y. Pushpakumara', role: 'Researcher' },
    { name: 'K.A.A. Wanigarathne', role: 'Researcher' },
    { name: 'M.A.N.T. Marasinghe', role: 'Researcher' },
    { name: 'Supun Chandrajith Senanayake', role: 'Researcher' },
  ],
}

export const contact = {
  heading: 'Contact Us',
  subheading:
    'Have a question about our systems research, publications, or collaboration opportunities? Send a message directly to our research group supervisor.',
  officeHours: 'Monday – Friday, 8:30 AM – 4:30 PM',
  recipientEmail: 'aja@ucsc.cmb.ac.lk',
  emails: [
    'aja@ucsc.cmb.ac.lk',
    'cik@ucsc.cmb.ac.lk',
    'tnb@ucsc.cmb.ac.lk',
  ],
}
