// Everything personal lives here. Replace the placeholders with your real details.
export const site = {
  name: 'Mayur Patel',
  role: 'Software Developer',
  status: 'Open to work in Calgary: on-site, hybrid or remote',
  headline: 'Software developer and IT support.',
  headlineSoft: 'I build fast, modern web apps, end to end.',
  intro:
    'Software developer and technical support specialist in Calgary. Bow Valley College Software Development graduate (GPA 3.82). I build apps with Java, C#/.NET, SQL and React, and support people and systems every day.',
  location: 'Calgary, AB',
  education: 'Software Development Diploma, Bow Valley College (2026, GPA 3.82)',
  email: 'bholi2062@gmail.com',
  github: 'https://github.com/Mayurrr1512',
  linkedin: 'https://www.linkedin.com/in/mayur-patel-272036344',
  // Web3Forms access key (public by design). NEXT_PUBLIC_WEB3FORMS_KEY in Vercel overrides it.
  web3formsKey: 'b6cde3c3-8eeb-4f83-ad9c-dbf2a204bc35',
  resume: '/resume.pdf', // put resume.pdf in /public
  // Cut-out photo with a transparent background (PNG), placed in /public.
  // Leave empty to show the placeholder figure.
  photo: '/mayur.png',
  about: [
    "I'm a software developer and technical support specialist based in Calgary. I graduated from Bow Valley College's Software Development Diploma in April 2026 with a 3.82 GPA. I enjoy the whole journey of a project: modelling the data, building the API and polishing the interface until it feels effortless.",
    'As an ERP Software Specialist I resolve Windows, Microsoft 365, network and access issues, deploy software with Intune and SCCM, and write user guides, so I care about software that is reliable and easy to use.',
    "I'm open to opportunities across Canada, on-site, hybrid or remote.",
  ],
};

export const services = [
  { title: 'Web development', text: 'Fast, responsive websites and landing pages built with React, Next.js and Tailwind CSS.' },
  { title: 'Full-stack apps', text: 'Complete products with Node.js APIs, MongoDB databases, sign-in and dashboards.' },
  { title: 'IT support and ERP', text: 'Keeping people and systems running: service desk support, Microsoft 365, accounts, deployment and ERP systems.' },
];

export const stack = ['Java', 'C# / .NET', 'SQL', 'React', 'TypeScript', 'Microsoft 365', 'Active Directory', 'Intune', 'ServiceNow', 'ERP systems'];

export const skills = [
  { title: 'Development', items: ['Java', 'C# / .NET', 'SQL', 'JavaScript / TypeScript', 'React and Next.js', 'Node.js, MongoDB, Docker'] },
  { title: 'Support and service desk', items: ['Incident and request management', 'Desktop and endpoint support', 'Active Directory and Entra ID', 'Microsoft 365, Teams, SharePoint', 'ServiceNow, Ivanti, Jira'] },
  { title: 'Systems and networking', items: ['Windows 10/11, macOS/iOS', 'Intune and SCCM/MECM', 'Patch management (Qualys)', 'VPN, LAN, TCP/IP, DNS, DHCP', 'PowerShell, ERP software'] },
  { title: 'People skills', items: ['Problem solving', 'Team collaboration', 'Clear communication', 'Customer service', 'User training and documentation'] },
];

export const experience = [
  {
    role: 'ERP Software Specialist',
    company: 'Raviya Construction',
    type: 'Permanent part-time',
    dates: 'Apr 2025 to present',
    place: 'Calgary, AB · On-site',
    text: 'On-site and remote technical support for staff: Windows, Microsoft 365, hardware, access and network issues, handled from intake to resolution. I manage accounts in Active Directory and Entra ID, deploy software with Intune and SCCM, test patches in Qualys, and support ERP users.',
    tags: ['ServiceNow', 'Active Directory', 'Intune', 'SCCM', 'ERP'],
  },
  {
    role: 'App Developer (internship)',
    company: 'Contribiia',
    type: 'Internship',
    dates: 'Jan 2026 to Apr 2026',
    place: 'Calgary, AB · Remote',
    text: 'Built and tested features for a savings-club app with a remote team, tracking work in Jira and Azure DevOps and debugging issues.',
    tags: ['App development', 'Jira', 'Azure DevOps', 'Testing'],
  },
  {
    role: 'Concierge desk and security',
    company: 'GardaWorld',
    type: 'Permanent full-time',
    dates: 'Jun 2025 to present',
    place: 'Calgary, AB',
    text: 'Serve tenants and visitors at a downtown office tower concierge desk, operate access control and CCTV, and log and escalate incidents.',
    tags: ['Customer service', 'Communication', 'Problem solving'],
  },
];


// status: 'live' | 'done' | 'progress' | 'planned'
// image: a screenshot in /public/projects. Without one, a simple drawing (art) is shown.
export const projects = [
  {
    title: 'DeskFlow: IT help desk',
    status: 'done',
    description:
      'A full-stack service desk for logging, routing and resolving IT tickets. Role-based access, an SLA engine with at-risk and breached states, internal notes, an audit trail and a live SLA dashboard.',
    tags: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind', 'JWT'],
    code: 'https://github.com/Mayurrr1512/deskflow-helpdesk',
    image: '/projects/deskflow.jpg',
  },
  {
    title: 'Stockyard ERP',
    status: 'done',
    description:
      'An inventory and purchasing system for a construction materials yard. Tracks stock, flags low items, turns alerts into purchase orders, receives deliveries and exports to Excel.',
    tags: ['React', 'TypeScript', 'C# / ASP.NET Core', 'EF Core', 'SQL', 'xUnit'],
    code: 'https://github.com/Mayurrr1512/Stockyard-ERP',
    image: '/projects/stockyard.jpg',
  },
  {
    title: 'Personal portfolio',
    status: 'live',
    description:
      'This site. Built with Next.js, React, Tailwind CSS and GSAP, with a contact form that emails me through Web3Forms. Deployed on Vercel.',
    tags: ['Next.js', 'React', 'Tailwind', 'GSAP', 'Vercel'],
    code: 'https://github.com/Mayurrr1512',
    image: '/projects/portfolio.jpg',
  },
  {
    title: 'Savings-club app features',
    status: 'done',
    description:
      'App Developer internship at Contribiia: built and tested features for a savings-club app with a remote team, tracked in Jira and Azure DevOps.',
    tags: ['App development', 'Jira', 'Azure DevOps'],
    art: 'tasks',
  },
];
