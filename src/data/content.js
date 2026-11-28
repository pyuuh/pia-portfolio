export const content = {
  profile: {
    name: 'Pia C. Pacana',
    shortName: 'pia.dev',
    greeting: "Hello, I'm Pia C. Pacana!",
    roleTitle: 'UI/UX Designer & Front-End Developer',
    locationBadge: 'CAGAYAN DE ORO, PHILIPPINES',
    summary:
      'IT student specializing in the Internet of Things, designing minimalist interfaces and building AI & IoT experiences.',
    degree: 'BS Information Technology (Major in Internet of Things)',
    university: 'University of Science and Technology of Southern Philippines (USTP) – CDO Campus',
    location: 'Cagayan de Oro City, Philippines',
    expectedGraduation: 'May 2027',
    seeking: 'IT Internship (OJT)',
    resumeUrl: '/resume.pdf',
    photoUrl: '/pia-photo.jpg',
    photoBadge: 'BSIT • IoT',
  },

  sections: [
    { id: 'hero', label: 'Home', hud: '00 // HOME' },
    { id: 'about', label: 'About', hud: '01 // ABOUT' },
    { id: 'projects', label: 'Projects', hud: '02 // MY WORK' },
    { id: 'experience', label: 'Experience', hud: '03 // TIMELINE' },
    { id: 'skills', label: 'Skills', hud: '04 // TOOLBOX' },
    { id: 'certifications', label: 'Certifications', hud: '05 // CREDENTIALS' },
    { id: 'contact', label: 'Contact', hud: '06 // CONTACT' },
  ],

  hero: {
    ctaPrimary: { label: 'View Projects', href: '#projects' },
    ctaResume: { label: 'Download Resume', href: '/resume.pdf' },
    ctaContact: { label: 'Contact', href: '#contact' },
  },

  about: {
    hudLabel: 'HELLO!',
    heading: 'Building practical interfaces for AI, web, and IoT systems.',
    introBefore:
      'I am an Information Technology student majoring in Internet of Things at USTP CDO Campus, expected to graduate in May 2027. I focus on front-end development, UI/UX design, and connecting hardware-software systems into ',
    introHighlight: 'clean, usable web and mobile applications',
    introAfter: '.',
    highlights: [
      {
        label: 'EDUCATION',
        value: 'BS Information Technology (Major in Internet of Things)',
        sub: 'USTP CDO Campus • Expected May 2027',
      },
      {
        label: 'LOCATION',
        value: 'Cagayan de Oro City, Philippines',
        sub: 'Open to on-site, hybrid, or remote OJT',
      },
      {
        label: 'ACADEMIC STANDING',
        value: "2x Dean's Lister & City Scholar",
        sub: 'Iskolar sa Dakbayan • Cagayan de Oro City',
      },
    ],
  },

  projects: [
    {
      id: 'cacaoguard',
      title: 'CacaoGuard',
      status: 'Capstone',
      role: 'Front-End Developer',
      date: 'November 2026',
      summary:
        'UAV-based cacao black pod disease detection using YOLOv8 and ResNet-50 on a Raspberry Pi 4B, paired with a SQLite-backed web dashboard.',
      details:
        'Built as our capstone research project for real-time UAV disease screening. The system runs YOLOv8 object detection and ResNet-50 binary classification on a Raspberry Pi 4B companion computer, while the SQLite-backed web dashboard logs detection metrics and visualizes crop health analytics for plantation operators in Initao, Misamis Oriental.',
      stack: ['YOLOv8', 'ResNet-50', 'Raspberry Pi 4B', 'SQLite', 'Web Dashboard'],
      screenshots: [
        { src: '/projects/cacaoguard-web.png', alt: 'CacaoGuard web dashboard screenshot' },
        { src: '/projects/cacaoguard-mobile.png', alt: 'CacaoGuard mobile view screenshot' },
      ],
      liveUrl: null,
    },
    {
      id: 'routa-cagayan',
      title: 'Routa Cagayan',
      status: 'Champion',
      role: 'UI & Integration Developer',
      date: 'October 2026',
      summary:
        'Mini-hackathon champion. A public-transport route finder for Cagayan de Oro City.',
      details:
        'Architected a smart urban mobility and transit-optimization web app focused on public-transport accessibility across Cagayan de Oro City. Built responsive UI components and route-integration logic under tight hackathon deadlines.',
      stack: ['React', 'JavaScript', 'CSS', 'Responsive UI'],
      screenshots: [
        { src: '/projects/routa-1.png', alt: 'Routa Cagayan screenshot 1' },
        { src: '/projects/routa-2.png', alt: 'Routa Cagayan screenshot 2' },
        { src: '/projects/routa-3.png', alt: 'Routa Cagayan screenshot 3' },
        { src: '/projects/routa-4.png', alt: 'Routa Cagayan screenshot 4' },
        { src: '/projects/routa-5.png', alt: 'Routa Cagayan screenshot 5' },
      ],
      liveUrl: null,
    },
    {
      id: 'personal-collection',
      title: 'Personal Collection App',
      status: 'Prototype',
      role: 'UI/UX & Prototype Developer',
      date: 'Prototype Only',
      summary:
        'Mobile app prototype for a personal-collection business so customers do not have to visit the office to get products.',
      details:
        'Designed a mobile application prototype enabling customers of a personal-collection business to browse items and place orders remotely without needing to visit the physical office. Prototype only.',
      stack: ['Mobile UI', 'Figma'],
      screenshots: [
        { src: '/projects/pc-1.png', alt: 'Personal Collection App prototype screen 1' },
        { src: '/projects/pc-2.png', alt: 'Personal Collection App prototype screen 2' },
        { src: '/projects/pc-3.png', alt: 'Personal Collection App prototype screen 3' },
        { src: '/projects/pc-4.png', alt: 'Personal Collection App prototype screen 4' },
        { src: '/projects/pc-5.png', alt: 'Personal Collection App prototype screen 5' },
        { src: '/projects/pc-6.png', alt: 'Personal Collection App prototype screen 6' },
        { src: '/projects/pc-7.png', alt: 'Personal Collection App prototype screen 7' },
      ],
      liveUrl: null,
    },
    {
      id: 'gwa-calculator',
      title: 'GWA Calculator for USTP Students',
      status: 'Solo',
      role: 'Solo Developer',
      date: 'December 2025',
      summary:
        'Solo project web tool that computes General Weighted Average (GWA) using the official USTP grading scheme.',
      details:
        'Developed and deployed a focused academic web utility tailored to USTP students, aligning grade computation with the official USTP grading scheme in a clean, responsive interface.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      screenshots: [
        { src: '/projects/gwa-1.png', alt: 'GWA Calculator for USTP Students main view' },
        { src: '/projects/gwa-2.png', alt: 'GWA Calculator computation result view' },
      ],
      liveUrl: null,
    },
    {
      id: 'ampria',
      title: 'Ampria',
      status: 'Concept',
      role: 'Concept & UI Prototype Designer',
      date: 'Concept Only',
      summary:
        'IoT energy-monitoring app concept and UI prototype that tracks per-appliance kWh and daily cost.',
      details:
        'Explored an IoT energy-monitoring interface tracking per-appliance kWh usage and estimated daily cost. Kept as a concept and UI prototype only; not developed further because similar plug-in devices already exist.',
      stack: ['IoT Concept', 'UI/UX Prototype', 'Figma'],
      screenshots: [
        { src: '/projects/ampria-1.png', alt: 'Ampria IoT energy monitoring UI screen 1' },
        { src: '/projects/ampria-2.png', alt: 'Ampria IoT energy monitoring UI screen 2' },
        { src: '/projects/ampria-3.png', alt: 'Ampria IoT energy monitoring UI screen 3' },
        { src: '/projects/ampria-4.png', alt: 'Ampria IoT energy monitoring UI screen 4' },
      ],
      liveUrl: null,
    },
  ],

  experience: [
    {
      id: 'gdgoc',
      role: 'Promotions Lead',
      organization: 'Google Developer Groups On Campus (GDGOC) USTP',
      period: 'AY 2026–2027',
      previewTag: 'GDGOC USTP',
      previewTitle: 'Campus Tech Events & Community Outreach',
      previewNote: 'Led promotional strategies, digital campaigns, and student engagement for workshops.',
      previewImage: null,
      highlights: [
        'Spearheaded promotional strategies, digital campaign execution, and community engagement for campus tech events and workshops.',
        'Coordinated outreach initiatives to expand student participation across the IT department.',
      ],
    },
    {
      id: 'site-progvar',
      role: 'Front-End Developer',
      organization: 'Society of Information Technology Enthusiasts (SITE) ProgVar',
      period: 'AY 2026–2027',
      previewTag: 'SITE PROGVAR',
      previewTitle: 'Departmental Web Portals & Reusable UI',
      previewNote: 'Built responsive front-end components and web applications with student developers.',
      previewImage: null,
      highlights: [
        'Collaborate with student developers to build and maintain front-end web applications and portals for departmental initiatives.',
        'Implement reusable design components with responsive layouts.',
      ],
    },
    {
      id: 'lex-ulead',
      role: 'Delegate',
      organization: 'LeX uLead USTP x Singapore Polytechnic',
      period: 'Cross-Institutional',
      previewTag: 'LEX ULEAD',
      previewTitle: 'USTP x Singapore Polytechnic Program',
      previewNote: 'Represented USTP in an international student leadership and learning exchange.',
      previewImage: null,
      highlights: [
        'Represented USTP as a delegate in the LeX uLead USTP x Singapore Polytechnic collaboration.',
      ],
    },
  ],

  skills: [
    {
      category: 'Languages',
      code: 'LANG',
      description: 'Core programming and markup languages I use for web interfaces, scripting, and IoT logic.',
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Python'],
    },
    {
      category: 'Frameworks',
      code: 'FWK',
      description: 'Modern web, mobile, and backend frameworks for building responsive applications.',
      items: ['React.js', 'React Native', 'Node.js', 'Django'],
    },
    {
      category: 'Databases',
      code: 'DB',
      description: 'Relational and embedded databases used in capstone dashboards and web utilities.',
      items: ['MySQL', 'SQLite'],
    },
    {
      category: 'Tools',
      code: 'TOOL',
      description: 'Version control, deployment, API testing, and UI design tools for daily workflows.',
      items: ['Git', 'GitHub', 'Vercel', 'Vite', 'Postman', 'Figma', 'VS Code', 'Canva'],
    },
    {
      category: 'Specializations',
      code: 'SPEC',
      description: 'Focus areas bridging user-centered design with connected hardware systems.',
      items: ['Frontend Development', 'UI/UX Design', 'IoT Systems Integration'],
    },
  ],

  certifications: [
    {
      title: 'CCNA: Enterprise Networking, Security, and Automation',
      issuer: 'Cisco Networking Academy',
      date: 'Sep 2026',
      type: 'Certification',
    },
    {
      title: 'Artificial Intelligence for Communities',
      issuer: 'VJAL Institute',
      date: 'Aug 2026',
      type: 'Certification',
    },
    {
      title: 'Mini-Hackathon Champion',
      issuer: 'Routa Cagayan',
      date: 'Oct 2026',
      type: 'Achievement',
    },
    {
      title: "2x Dean's Lister",
      issuer: 'USTP CDO Campus (1st Sem AY 2024–2025 & 1st Sem AY 2025–2026)',
      date: '2024–2026',
      type: 'Academic Honor',
    },
    {
      title: 'City Scholar (Iskolar sa Dakbayan)',
      issuer: 'Cagayan de Oro City',
      date: 'Scholar',
      type: 'Scholarship',
    },
  ],

  contact: {
    hudLabel: 'CONTACT ME',
    heading: 'THANK YOU',
    quote: '“Good design is as little design as possible — clear, thoughtful, and human.”',
    items: [
      {
        id: 'email',
        label: 'Email',
        value: 'pacana.pia123@gmail.com',
        href: 'mailto:pacana.pia123@gmail.com',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/pyuuh',
        href: 'https://github.com/pyuuh',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/pia-pacana',
        href: 'https://linkedin.com/in/pia-pacana',
      },
      {
        id: 'phone',
        label: 'Phone',
        value: '+639623306167',
        href: 'tel:+639623306167',
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Cagayan de Oro City',
        href: null,
      },
    ],
  },
};
