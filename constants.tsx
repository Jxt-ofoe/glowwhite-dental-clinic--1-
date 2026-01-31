
import { Service, PriceItem } from './types';

export const CLINIC_INFO = {
  name: "GlowWhite Dental Clinic",
  location: "North Legon, Accra. Madina Ritz Junction, Agbogba Road. Adjacent Benab Oil Filling Station.",
  phones: ["027 184 2345", "053 964 7100"],
  email: "info@glowwhitedental.com",
  whatsapp: "233271842345",
  social: {
    facebook: "https://facebook.com/glowwhitedental",
    instagram: "https://instagram.com/glowwhitedental"
  }
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Registration & Consultation',
    description: 'A comprehensive evaluation of your oral health to create a personalized treatment plan.',
    icon: 'fa-clipboard-check',
    image: '/glo/pic3.jpg'
  },
  {
    id: '2',
    title: 'Scaling and Polishing',
    description: 'Professional cleaning to remove plaque and tartar, leaving your teeth smooth and bright.',
    icon: 'fa-tooth',
    image: '/glo/pic2.webp'
  },
  {
    id: '3',
    title: 'Fillings (GIC & Composite)',
    description: 'Repairing cavities with tooth-colored materials for a natural look and lasting strength.',
    icon: 'fa-fill-drip',
    image: '/glo/pic4.jpg'
  },
  {
    id: '4',
    title: 'Root Canal Treatment',
    description: 'Saving damaged or infected teeth with precise internal cleaning and sealing.',
    icon: 'fa-microscope',
    image: '/glo/Root-Canal-Treatment.jpg'
  },
  {
    id: '5',
    title: 'Extractions & Surgery',
    description: 'Safe removal of problematic teeth, including difficult and surgical extractions.',
    icon: 'fa-syring',
    image: '/glo/Tooth-Extraction-1024x768.webp'
  },
  {
    id: '6',
    title: 'Crowns (PFM & Zirconia)',
    description: 'Restoring damaged teeth with high-quality, durable crowns that look just like natural teeth.',
    icon: 'fa-crown',
    image: '/glo/pfm-crowns-treatment-service.png'
  },
  {
    id: '7',
    title: 'Dentures',
    description: 'Custom-fitted acrylic or flexible dentures for comfortable tooth replacement.',
    icon: 'fa-teeth-open',
    image: '/glo/dentures-3.jpg'
  },
  {
    id: '8',
    title: 'Orthodontics (Braces & Aligners)',
    description: 'Straighten your smile with traditional braces or modern clear Invisalign aligners.',
    icon: 'fa-grip-lines-vertical',
    image: '/glo/rubber-bands-for-braces-scaled-1.jpg'
  }
];

export const PRICE_LIST: PriceItem[] = [
  {
    category: "General Procedures",
    items: [
      { name: "Registration and Consultation", price: "200" },
      { name: "Scaling and Polishing", price: "500 - 700" },
      { name: "Glass Ionomer Cement Filling", price: "500" },
      { name: "Composite Filling", price: "600" },
      { name: "Forceps Extraction", price: "700" },
      { name: "Difficult Extraction", price: "1,000" },
      { name: "Surgical Extraction", price: "1,500 - 2,000" },
      { name: "Operculectomy", price: "800" },
    ]
  },
  {
    category: "Root Canal Treatment",
    items: [
      { name: "Front Tooth Root Canal", price: "1,500" },
      { name: "Posterior Root Canal", price: "1,800" },
    ]
  },
  {
    category: "Dentures and Crowns",
    items: [
      { name: "Acrylic Dentures", price: "1,500 - 2,000" },
      { name: "Flexible Dentures", price: "2,000 - 2,500" },
      { name: "PFM Crown", price: "2,000" },
      { name: "Zirconia Crown", price: "4,000" },
    ]
  },
  {
    category: "Orthodontics",
    items: [
      { name: "Braces", price: "15,000" },
      { name: "Clear Aligners (Invisalign)", price: "35,000 - 40,000" },
    ]
  }
];
