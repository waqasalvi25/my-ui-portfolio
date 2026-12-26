export const categories = ['All Projects', 'Business Websites', 'E-commerce', 'Education', 'Creative Websites'] as const;
export const projects = [
  { id: 'golden-desserts', name: 'Golden Desserts', url: 'https://goldendesserts.com/', category: 'E-commerce', tone: 'rose' },
  { id: 'skillzify', name: 'Skillzify', url: 'https://skillzifi.com/', category: 'Education', tone: 'violet' },
  { id: 'sports-venting', name: 'Sports Venting', url: 'https://sportsventing.com/', category: 'Creative Websites', tone: 'orange' },
  { id: 'lom', name: 'LOM', url: 'https://react.customdev.solutions/prestige-pad-core-main/', category: 'Business Websites', tone: 'blue' },
  { id: 'qurama', name: 'Qurama', url: 'https://react.customdev.solutions/qurama', category: 'Creative Websites', tone: 'green' },
  { id: 'newyork-best-publisher', name: "New York's Best Publisher", url: 'https://newyorksbestpublisher.com/', category: 'Business Websites', tone: 'blue' },
  { id: 'neurix', name: 'Neurix Diagnostics', url: 'https://neurixdiagnostics.com/', category: 'Business Websites', tone: 'violet' },
  { id: 'alburr', name: 'Alburr', url: 'https://alburr.com/', category: 'Business Websites', tone: 'green' },
  { id: 'montrosel', name: 'Montrosel', url: 'https://montrosel.com/', category: 'Business Websites', tone: 'rose' },
  { id: 'aggrain', name: 'Aggrain Industries', url: 'https://aggrainindustries.com/', category: 'Business Websites', tone: 'green' },
  { id: 'jorge', name: 'Jorge', url: 'https://jorge-nu.vercel.app/', category: 'Creative Websites', tone: 'orange' },
  { id: 'rosemarie', name: 'Peace, Love & War', url: 'https://rosemarie-nine.vercel.app/', category: 'Creative Websites', tone: 'rose' },
];
export function filterProjects(category: string) { return category === 'All Projects' ? projects : projects.filter(project => project.category === category); }
export const designCategories = ['All Designs', 'Fashion & Beauty', 'E-commerce', 'Business', 'Creative'] as const;
export const designs = [
  { id: 'cave', name: 'CAVE', category: 'Fashion & Beauty', tone: 'rose', summary: 'Dark streetwear storefront with bold product storytelling.', image: '/images/designs/cave.jpg' },
  { id: 'nwakaego', name: 'Nwakaego Charity Foundation', category: 'Creative', tone: 'orange', summary: 'Warm nonprofit homepage built around campaigns and giving.', image: '/images/designs/nwakaego.jpg' },
  { id: 'world-of-art', name: 'World of Art', category: 'Fashion & Beauty', tone: 'violet', summary: 'High-energy fashion shop with sale-led product discovery.', image: '/images/designs/world-of-art.jpg' },
  { id: 'gym-nex', name: 'GYM NEX', category: 'Business', tone: 'orange', summary: 'Athletic gym site with membership plans and class offers.', image: '/images/designs/gym-nex.jpg' },
  { id: 'wesley', name: 'Wesley', category: 'E-commerce', tone: 'green', summary: 'Product-rich vape shop with category browsing and features.', image: '/images/designs/wesley.jpg' },
  { id: 'nikkis', name: "Nikki's", category: 'Fashion & Beauty', tone: 'rose', summary: 'Clean fashion boutique with lifestyle-led collections.', image: '/images/designs/nikkis.jpg' },
  { id: 'hatekillers', name: 'HateKillers', category: 'Fashion & Beauty', tone: 'orange', summary: 'Apparel brand store with a bright, message-driven layout.', image: '/images/designs/hatekillers.jpg' },
  { id: 'willowview', name: 'Willowview', category: 'E-commerce', tone: 'green', summary: 'Furniture shop organized by room, category, and bestsellers.', image: '/images/designs/willowview.jpg' },
  { id: 'sbextensions', name: 'SBExtensions', category: 'Fashion & Beauty', tone: 'rose', summary: 'Beauty storefront for hair, wigs, and featured products.', image: '/images/designs/sbextensions.jpg' },
  { id: 'sign-of-the-cross', name: 'Sign of the Cross', category: 'Fashion & Beauty', tone: 'blue', summary: 'Jewelry boutique with a calm editorial product gallery.', image: '/images/designs/sign-of-the-cross.jpg' },
  { id: 'harry-chen', name: 'Harry Chen', category: 'Business', tone: 'blue', summary: 'Travel agency homepage with packages and destination cards.', image: '/images/designs/harry-chen.jpg' },
  { id: 'future-road', name: 'Future Road Constructions', category: 'Business', tone: 'orange', summary: 'Construction company site with services, projects, and quotes.', image: '/images/designs/future-road.jpg' },
  { id: 'winnovation', name: 'Winnovation Design', category: 'E-commerce', tone: 'violet', summary: '3D model marketplace with collections and creator tools.', image: '/images/designs/winnovation.jpg' },
  { id: 'peace-love-war', name: 'Peace, Love & War', category: 'Creative', tone: 'rose', summary: 'Author site with a cinematic story-led reading experience.', image: '/images/designs/peace-love-war.jpg' },
  { id: 'sandra-delice', name: 'Sandra Delice', category: 'Fashion & Beauty', tone: 'rose', summary: 'Soft beauty storefront with product rituals, offers, and journal posts.', image: '/images/designs/sandra-delice.jpg' },
  { id: 'aqesthetics', name: 'Aqesthetics', category: 'Fashion & Beauty', tone: 'green', summary: 'Natural beauty shop with category stories, products, and testimonials.', image: '/images/designs/aqesthetics.jpg' },
];
export function filterDesigns(category: string) { return category === 'All Designs' ? designs : designs.filter(design => design.category === category); }
export const skillGroups = [
  { title: 'Frontend development', number: '01', description: 'Thoughtful code. Seamless experiences.', skills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Redux Toolkit', 'Context API', 'REST API Integration', 'Responsive Web Design'] },
  { title: 'UI/UX design', number: '02', description: 'From the first sketch to the final detail.', skills: ['Figma', 'Adobe XD', 'Wireframing', 'High-Fidelity UI Design', 'Interactive Prototyping', 'User Research', 'User Flows', 'Information Architecture', 'Design Systems', 'Typography', 'Color Theory', 'Usability Testing', 'Developer Handoff'] },
  { title: 'Backend & tools', number: '03', description: 'The tools that bring it all together.', skills: ['Node.js', 'Express.js', 'MongoDB', 'Git & GitHub', 'Vite', 'WordPress'] },
];
export const experiences = [
  { company: 'Salsoft Technologies', role: 'UI/UX Designer', period: 'November 2024 — Present', details: ['Designing wireframes and high-fidelity interfaces.', 'Creating interactive prototypes in Figma and Adobe XD.', 'Developing reusable design systems, conducting user research and preparing developer handoff.'], current: true },
  { company: 'Salsoft Technologies', role: 'Frontend Developer', period: 'November 2020 — November 2024', details: ['Developed responsive applications using React.js and Next.js.', 'Built reusable components and integrated REST APIs.', 'Managed state with Redux Toolkit and Context API, improved performance and developed WordPress websites.'], current: false },
  // { company: 'Salsoft Technologies', role: 'Frontend Developer · MERN Stack', period: 'November 2020 — November 2024', details: ['Developed responsive applications using React.js and Next.js.', 'Built reusable components and integrated REST APIs.', 'Managed state with Redux Toolkit and Context API, improved performance and developed WordPress websites.'], current: false },
  { company: 'GI Extension', role: 'Junior Frontend Developer', period: 'August 2020 — October 2020', details: [], current: false },
  { company: 'Horizon Technologies', role: 'Internship & Trainee Frontend Developer', period: 'June 2019 — December 2019', details: [], current: false },
];
