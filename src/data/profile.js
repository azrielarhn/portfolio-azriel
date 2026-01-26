export const profile = {
  name: 'Azriel',
  headline: 'IT Infrastructure & System Engineer',
  location: 'Depok, West Java, Indonesia',
  email: 'azrielakbarh07@gmail.com',
  phone: '+62 812-8815-6353',
  lastUpdated: 'Jan 2026',
  links: {
    github: 'https://github.com/azrielarhn',
    linkedin: 'https://www.linkedin.com/in/azrielarhn',
    instagram: 'https://www.instagram.com/in/azrielarhn'
  },

  summary: [
    'IT Infrastructure & System Engineer with hands-on experience supporting banking and enterprise systems in 24/7 operational environments, focusing on stability, monitoring, incident handling, and operational readiness.'
  ],

  tags: ['IT Infrastructure', 'System Operations', 'Windows Server', 'Networking', 'CCTV', 'Monitoring', 'Backup & Restore', 'Incident Management'],

  // ✅ App.jsx membaca: { icon, title, text }
  highlights: [
    { icon: '🛡️', title: 'Reliability & Security', text: 'Keeping systems available, secure, and operational through routine checks, preventive actions, and sensible access controls.' },
    { icon: '📈', title: 'Monitoring & Incident Handling', text: 'Proactive system and network monitoring, handling incidents in line with SLA expectations and addressing root causes to reduce recurring issues.' },
    { icon: '📝', title: 'Documentation Driven', text: 'Maintaining clear and practical documentation—SOPs, checklists, and incident records—to support easier maintenance and effective teamwork.' }
  ],

  // ✅ App.jsx membaca: { title, desc?, items: (string|{name, level})[] }
  
  skills: [
  {
    title: 'IT Infrastructure & System Operations',
    desc: 'Daily infrastructure operations to ensure the system is stable, secure, and ready for use.',
    items: [
      { name: 'Windows Server / Windows Client Administration', level: 'Intermediate' },
      { name: 'Linux Server (Basic Administration)', level: 'Basic' },
      { name: 'Active Directory (User & Policy Management)', level: 'Intermediate' },
      { name: 'System Health Check & Preventive Maintenance', level: 'Intermediate' },
      { name: 'Operational Documentation (SOP, checklist, report)', level: 'Advanced' }
    ]
  },

  {
    title: 'Monitoring & Reliability',
    desc: 'Operational monitoring, incident response based on SLAs, and improving system stability.',
    items: [
      { name: 'System & Network Monitoring', level: 'Intermediate' },
      { name: 'Alert Handling & Prioritization (SLA-based)', level: 'Intermediate' },
      { name: 'Incident Handling & Escalation', level: 'Intermediate' },
      { name: 'Root Cause Analysis (Basic)', level: 'Basic' },
      { name: 'Daily Ops Reporting & Incident Log', level: 'Advanced' }
    ]
  },

  {
    title: 'Networking & Surveillance',
    desc: 'Network support and surveillance systems to support operations and physical security.',
    items: [
      { name: 'LAN / WAN Troubleshooting', level: 'Intermediate' },
      { name: 'Network Device Connectivity & Support', level: 'Intermediate' },
      { name: 'CCTV Installation, Configuration & Monitoring', level: 'Intermediate' },
      { name: 'CCTV NVR Maintenance & Playback Review', level: 'Intermediate' }
    ]
  },

  {
    title: 'IT Support',
    desc: 'Direct technical support for users and operational device readiness.',
    items: [
      { name: 'User Support & Troubleshooting', level: 'Advanced' },
      { name: 'Device Setup & System Access Support', level: 'Advanced' },
      { name: 'Basic Network Issue Handling', level: 'Intermediate' },
      { name: 'Operational Reporting (Excel)', level: 'Intermediate' }
    ]
  },

  {
    title: 'Tools (Operational Stack)',
    desc: 'Tools used for monitoring, documentation, and operational reporting.',
    items: [
      { name: 'Zabbix (Monitoring)', level: 'Intermediate' },
      { name: 'Microsoft Excel (Operational Reporting)', level: 'Intermediate' },
      { name: 'Microsoft Office', level: 'Advanced' },
      { name: 'Windows Server Tools', level: 'Intermediate' },
      { name: 'CCTV NVR Software', level: 'Intermediate' }
    ]
  },

  {
    title: 'Scripting & Automation',
    desc: 'Light automation to assist with daily operational tasks.',
    items: [
      { name: 'PowerShell (Basic Scripting)', level: 'Basic' },
      { name: 'Batch / Script-based Task Automation', level: 'Basic' }
    ]
  },

  {
    title: 'Basic Security Practices',
    desc: 'The implementation of basic security practices to support a safe operational environment.',
    items: [
      { name: 'Access Control & Least Privilege Awareness', level: 'Intermediate' },
      { name: 'Backup Verification & Recovery Readiness', level: 'Intermediate' },
      { name: 'Patch & Update Awareness', level: 'Basic' }
    ]
  }
],
  
  // ✅ App.jsx membaca: { role, company, period, points: [] }

  experience: [
  {
    role: 'IT Infrastructure / Operations Support',
    company: 'Banking Environment (24/7 Operations)',
    location: 'Branch Office Jakarta Fatmawati',
    period: 'September 2023 - Present',
    focus:
      '24/7 operations, monitoring, SLA-driven incident response, backup verification, and operational documentation.',
    tags: ['24/7 Ops', 'Monitoring', 'Incident SLA', 'Backup', 'SOP', 'CCTV'],
    points: [
      'Supported mission-critical infrastructure operations in a 24/7 environment, ensuring continuous service availability and system stability.',
      'Performed continuous monitoring of systems, networks, and telecommunications services to detect and prevent potential issues proactively.',
      'Executed routine backup and recovery procedures, including backup verification, to maintain data integrity and recovery readiness.',
      'Handled SLA-driven incident response, from initial identification and escalation to resolution and closure.',
      'Coordinated with internal teams and external vendors to resolve technical issues and improve service reliability.',
      'Created and maintained operational documentation such as SOPs, logs, and incident reports to support audits and knowledge sharing.',
      'Conducted installation, monitoring, and maintenance of CCTV systems to support physical security and infrastructure readiness.',
    ],
  },
  {
    role: 'System & IT Support',
    company: 'Education / Campus Operations',
    location: 'Muhammadiyah 29 Middle School, Depok',
    period: 'January - June 2023',
    focus: 'System stability, daily monitoring, exam readiness support, and technical documentation.',
    tags: ['Monitoring', 'Troubleshooting', 'Exam Readiness', 'Documentation'],
    points: [
      'Supported the stability of internal web-based systems used for document archiving and academic operations.',
      'Performed daily system monitoring and troubleshooting to ensure smooth service during operational hours.',
      'Ensured system and network readiness during large-scale online examinations (200+ participants).',
      'Assisted with system setup, configuration, and validation prior to critical academic activities.',
      'Provided direct technical support to lecturers and staff, including system access and workstation assistance.',
      'Documented technical issues and resolutions as references for future support and continuous improvement.',
      'Contributed to improving system reliability and operational stability through post-operation evaluations.',
    ],
  },
  {
    role: 'Network / System Support (Event Operations)',
    company: 'Large-scale Events (Multiple Sessions)',
    location: 'Career and Major Services, South Tangerang',
    period: 'January 2021 - December 2022',
    focus: 'Event infrastructure setup, live monitoring, rapid troubleshooting, and post-event technical notes.',
    tags: ['Event Ops', 'Network', 'Live Monitoring', 'Rapid Troubleshooting'],
    points: [
      'Prepared and set up event infrastructure, including network, devices, and supporting systems prior to event execution.',
      'Conducted connectivity testing and system validation to ensure readiness before live sessions.',
      'Monitored network and system performance throughout live event operations.',
      'Performed rapid troubleshooting to maintain service stability and minimize disruptions during events.',
      'Coordinated with internal technical teams and vendors to resolve issues efficiently during live operations.',
      'Created post-event technical notes and documentation for evaluation and improvement.',
      'Supported the successful execution of events in line with schedule and stakeholder expectations.',
    ],
  },
],


  // ✅ App.jsx membaca: { title, desc, tags: [], links?: {demo, repo} 

  projects: [
  {
    kicker: 'Thesis Project',
    meta: '2023',
    title: 'Web-Based Digital Archiving System (Thesis)',
    badge: 'Thesis',
    desc: 'Web-based digital archiving system built using the Rapid Application Development (RAD) approach to streamline document management.',
    focus: 'Structured workflows, access control, and maintainable documentation.',
    tags: ['System Design', 'Web App', 'Documentation'],
  },
  {
    kicker: 'Operations Pack',
    meta: 'Ops',
    title: 'Infrastructure Operations SOP Pack',
    badge: 'Ops',
    desc: 'Template SOP/checklist for health checks, backup verification, incident logging, and daily operational reporting.',
    focus: 'Operational consistency, audit-ready records, and faster incident response.',
    tags: ['SOP', 'Monitoring', 'Backup', 'Reporting'],
  },
  {
    kicker: 'Field Checklist',
    meta: 'Checklist',
    title: 'Network & CCTV Readiness Checklist',
    badge: 'Checklist',
    desc: 'Standardized checklist for CCTV maintenance and network connectivity checks to improve readiness and speed up troubleshooting.',
    focus: 'Reduced downtime through consistent checks and clearer troubleshooting paths.',
    tags: ['Networking', 'CCTV', 'Troubleshooting', 'Documentation'],
  },
],

  education: [
    {
      degree: 'Bachelor of Informatics Engineering',
      school: 'Pamulang University',
      period: '2019 — 2023',
      note: 'Thesis: Design and implementation of a web-based digital archiving system using the Rapid Application Development (RAD) methodology, focusing on system structure, documentation, and maintainability.'
    }
  ],
// ✅ App.jsx membaca: { title, desc, tags: [], links?: {demo, repo} }
  certifications: [
    'Intro to Data Analytics — RevoU (2025)',	
    'Web Programming — Dicoding (2023)',
    'TOEFL — Score 547',	
    'Data Science Bootcamp — Pamulang University (2023)',
    'Programming - LSP Pamulang (2023)',
  ]
}
