// Central place to edit business content: services, process steps, contact info.

export const contactInfo = {
  phone: '9791164603',
  phoneDisplay: '+91 97911 64603',
  email: 'alphatooltechengineering@gmail.com',
  location: 'Chennai, Tamil Nadu, India',
}

export const engineer = {
  name: 'Madesh Ram. R',
  title: 'Freelance Mold Design Engineer',
  skills: 'UG NX / CAD Design • Injection Mold Design • DFM • Electrode Design',
}

// icon: one of 'diamond' | 'square' | 'sheet' | 'bolt' | 'gear' — rendered by Icon.jsx
export const services = [
  {
    icon: 'diamond',
    title: 'Injection Mold Design',
    description: 'Complete core, cavity, slider, lifter, ejector and cooling system design.',
  },
  {
    icon: 'diamond',
    title: 'Plastic Part Design',
    description: 'DFM-focused plastic part development with draft, wall thickness and tooling considerations.',
  },
  {
    icon: 'square',
    title: '3D Mold Design',
    description: 'Detailed 3D mold assembly and component modeling for production tooling.',
  },
  {
    icon: 'sheet',
    title: '2D Manufacturing Drawings',
    description: 'Clear component drawings with dimensions, tolerances, materials and machining details.',
  },
  {
    icon: 'bolt',
    title: 'Electrode Design',
    description: 'EDM electrode modeling and manufacturing-ready electrode documentation.',
  },
  {
    icon: 'gear',
    title: 'Mold Modification & DFM',
    description: 'Design corrections, mold changes, feasibility review and manufacturing support.',
  },
]

export const designProcess = [
  {
    number: '01',
    title: 'Part Review',
    description: 'Study part geometry, material, shrinkage and molding requirements.',
  },
  {
    number: '02',
    title: 'DFM',
    description: 'Check draft, parting line, undercuts, wall thickness and ejection.',
  },
  {
    number: '03',
    title: 'Mold Design',
    description: 'Develop core/cavity, slides, lifters, runners, gates, cooling and ejection.',
  },
  {
    number: '04',
    title: 'Documentation',
    description: 'Prepare 2D drawings, BOM and manufacturing information.',
  },
]

export const aboutHighlights = [
  'Manufacturing-focused design',
  'Professional CAD modeling',
  'Clear engineering documentation',
  'Flexible freelance project support',
]

// Placeholder gallery entries — swap in real project photos under public/images/
export const galleryItems = [
  { title: 'Core & Cavity Layout', category: 'Injection Mold Design' },
  { title: 'Slider & Lifter Assembly', category: '3D Mold Design' },
  { title: 'EDM Electrode Set', category: 'Electrode Design' },
  { title: 'Manufacturing Drawing Set', category: '2D Drawings' },
]
