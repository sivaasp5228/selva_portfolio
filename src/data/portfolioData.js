// Portfolio data extracted faithfully from Graphic design portfolio 001.pdf (22 pages)

export const DESIGNER_INFO = {
  name: 'P S SELVA KUMAR',
  shortName: 'Selvakumar',
  role: 'Creative Graphic Designer',
  handle: '@s_e_l_v_a_filmdr',
  email: 'selvakumarnkl2002@gmail.com',
  phone: '+91 75503 99114',
  phoneHref: 'tel:+917550399114',
};

export const SECTIONS = [
  { id: 'page-1', page: 1, label: 'Cover' },
  { id: 'page-2', page: 2, label: 'Introduction' },
  { id: 'page-3', page: 3, label: 'About Me' },
  { id: 'page-4', page: 4, label: 'Education' },
  { id: 'page-5', page: 5, label: 'Personal Skills' },
  { id: 'page-6', page: 6, label: 'Work Experience' },
  { id: 'page-7', page: 7, label: 'Project Portfolio' },
  { id: 'page-8', page: 8, label: 'Big Level Events' },
  { id: 'page-9', page: 9, label: 'Social Media 1' },
  { id: 'page-10', page: 10, label: 'Social Media 2' },
  { id: 'page-11', page: 11, label: 'Fabric Print' },
  { id: 'page-12', page: 12, label: 'Clipon Boards' },
  { id: 'page-13', page: 13, label: 'LED Panel Design' },
  { id: 'page-14', page: 14, label: 'Flex Design' },
  { id: 'page-15', page: 15, label: 'LED Lighting' },
  { id: 'page-16', page: 16, label: 'Bottle Design' },
  { id: 'page-17', page: 17, label: 'Product Design' },
  { id: 'page-18', page: 18, label: 'Brand Identity' },
  { id: 'page-19', page: 19, label: 'Promotional' },
  { id: 'page-20', page: 20, label: 'Services' },
  { id: 'page-21', page: 21, label: 'Software' },
  { id: 'page-22', page: 22, label: 'Contact Me' },
];

export const EDUCATION_LIST = [
  {
    title: 'HIGHER SECONDARY CERTIFICATE',
    subtitle: 'C O M P U T E R   S C I E N C E',
    description:
      'Studied the fundamentals of graphic design, digital visual processing, photo editing, promotional media design, and the use of design software.',
    image: new URL('../assets/images/page_04_img_01.jpeg', import.meta.url).href,
    imagePosition: 'left',
  },
  {
    title: 'B.SC. VISUAL COMMUNICATION',
    subtitle: 'R A T H I N A M   C O L L E G E   O F   A R T S   A N D   S C I E N C E',
    degreeNote: 'Bachelor of Visual Communication Design',
    description:
      'Learned visual communication, branding, digital illustration, typography, interactive media design, and the development of creative concepts for the design industry.',
    image: new URL('../assets/images/page_04_img_02.png', import.meta.url).href,
    imagePosition: 'right',
  },
  {
    title: 'M.A. Mass Communication',
    subtitle: 'k a m a r a j   u n i v e r s i t y',
    degreeNote: 'Master of Visual Design / Creative Media',
    description:
      'Focused on design strategy, visual research, creative media innovation, and developing design solutions based on modern market needs.',
    image: new URL('../assets/images/page_04_img_03.png', import.meta.url).href,
    imagePosition: 'right',
  },
];

export const PERSONAL_SKILLS = [
  {
    title: 'Creative Thinking',
    description:
      'Able to generate innovative and engaging visual ideas for various design needs.',
    image: new URL('../assets/images/page_05_img_01.jpeg', import.meta.url).href,
  },
  {
    title: 'Concept Development',
    description:
      'Able to develop design concepts from initial ideas into polished and impactful visual outcomes.',
    image: new URL('../assets/images/page_05_img_02.jpeg', import.meta.url).href,
  },
  {
    title: 'Visual Communication',
    description:
      'Able to deliver messages effectively through visual elements such as color, typography, and layout.',
    image: new URL('../assets/images/page_05_img_03.jpeg', import.meta.url).href,
  },
];

export const WORK_EXPERIENCE = [
  {
    role: 'Senior Graphic Designer',
    period: '2 0 2 6  –  P r e s e n t',
    details:
      'GRAPHIC DESIGNER, KPR COLLEGE OF ARTS SCIENCE AND RESEARCH – 02/2026 – Present – TAMIL NADU, INDIA',
  },
  {
    role: 'Junior Graphic Designer',
    period: '2 0 2 4  –  2 0 2 5',
    details:
      'GRAPHIC & MULTIMEDIA DESIGNER, VIJAY SIGNAGE PVT. LTD. – 06/2025 – 01/2026 – TAMIL NADU, INDIA',
  },
  {
    role: 'Graphic Design Intern',
    period: '2 0 2 3  –  2 0 2 4',
    details:
      'SUPERVISOR, VIJAY SIGNAGE PVT. LTD. – 06/2023 – 05/2025 – TAMIL NADU, INDIA',
  },
];

export const SOFTWARE_CATEGORIES = [
  {
    num: '01',
    title: 'GRAPHIC DESIGN',
    items: [
      { name: 'Adobe Photoshop', short: 'Ps', color: '#001E36', text: '#31A8FF' },
      { name: 'Adobe Illustrator', short: 'Ai', color: '#330000', text: '#FF9A00' },
      { name: 'Adobe InDesign', short: 'Id', color: '#49021F', text: '#FF3366' },
      { name: 'CorelDRAW', short: 'Cd', color: '#1B5E20', text: '#66BB6A' },
      { name: 'Canva', short: 'Ca', color: '#00C4CC', text: '#FFFFFF' },
      { name: 'Figma', short: 'Fg', color: '#1E1E1E', text: '#F24E1E' },
    ],
  },
  {
    num: '02',
    title: 'VIDEO & PHOTO',
    items: [
      { name: 'Adobe Premiere Pro', short: 'Pr', color: '#00005B', text: '#9999FF' },
      { name: 'Adobe After Effects', short: 'Ae', color: '#00005B', text: '#9999FF' },
      { name: 'Adobe Lightroom', short: 'Lr', color: '#001E36', text: '#31A8FF' },
      { name: 'DaVinci Resolve', short: 'Dr', color: '#161B22', text: '#FF6B6B' },
      { name: 'Final Cut Pro', short: 'Fc', color: '#2B2B2B', text: '#E0E0E0' },
      { name: 'Blender', short: 'Bl', color: '#FFFFFF', text: '#EA7600' },
    ],
  },
  {
    num: '03',
    title: 'OFFICE & OTHER',
    items: [
      { name: 'Adobe Acrobat', short: 'Ac', color: '#B30B00', text: '#FFFFFF' },
      { name: 'Microsoft Word', short: 'W', color: '#185ABD', text: '#FFFFFF' },
      { name: 'Microsoft Excel', short: 'X', color: '#107C41', text: '#FFFFFF' },
      { name: 'Microsoft PowerPoint', short: 'P', color: '#C43E1C', text: '#FFFFFF' },
      { name: 'Microsoft Publisher', short: 'Pb', color: '#077568', text: '#FFFFFF' },
      { name: 'Final Draft', short: 'Fd', color: '#25B864', text: '#FFFFFF' },
    ],
  },
];

export const SERVICES_LIST = [
  {
    title: 'Brand Identity Design',
    description:
      'Creating logos, selecting brand colors, typography, and visual identity guidelines to build a professional brand image.',
    image: new URL('../assets/images/page_20_img_01.png', import.meta.url).href,
  },
  {
    title: 'Socia Media Design',
    description:
      'Designing creative social media content to make brand appearances more engaging and consistent.',
    image: new URL('../assets/images/page_20_img_02.png', import.meta.url).href,
  },
  {
    title: 'Packaging Design',
    description:
      'Creating modern and attractive product packaging designs that enhance product visual value.',
    image: new URL('../assets/images/page_20_img_03.png', import.meta.url).href,
  },
  {
    title: 'Company Profile Design',
    description:
      'Developing professional company profiles to introduce businesses in an informative and visually appealing way.',
    image: new URL('../assets/images/page_20_img_04.png', import.meta.url).href,
  },
];
