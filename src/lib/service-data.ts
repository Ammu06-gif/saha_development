export type ServiceSlug =
  | 'industrial-manpower'
  | 'automobile'
  | 'mobile-manufacturing'
  | 'die-casting'
  | 'recruitment'
  | 'housekeeping-gardening';

export interface ServiceItem {
  name: string;
  description: string;
  image: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  introduction: string;
  route: string;
  heroImage: string;
  servicesProvided: ServiceItem[];
}

export const serviceOrder: ServiceSlug[] = [
  'industrial-manpower',
  'automobile',
  'mobile-manufacturing',
  'die-casting',
  'recruitment',
  'housekeeping-gardening',
];

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  'industrial-manpower': {
    slug: 'industrial-manpower',
    title: 'Industrial Manpower Supply',
    introduction:
      'Specialized industrial staffing solutions for production-intensive facilities with dependable workforce deployment and shift continuity.',
    route: '/services/industrial-manpower',
    heroImage:
      'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?q=80&w=1800&auto=format&fit=crop',
    servicesProvided: [
      {
        name: 'Production Line Workers',
        description: 'Skilled manpower support for continuous production line operations and throughput targets.',
        image:
          'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Machine Operators',
        description: 'Trained operators for industrial machinery handling with process and safety compliance.',
        image:
          'https://images.unsplash.com/photo-1565791380709-49e5293f3f58?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Assembly Line Support',
        description: 'Workforce deployment for assembly support, line balancing, and production coordination.',
        image:
          'https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Packaging & Material Handling',
        description: 'Manpower for packaging, movement of materials, and dispatch-ready operations.',
        image:
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  automobile: {
    slug: 'automobile',
    title: 'Automobile Industry Workforce',
    introduction:
      'Supply trained manpower for automobile manufacturing units including car and bike production plants, supporting assembly lines and quality control.',
    route: '/services/automobile',
    heroImage:
      'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1800&auto=format&fit=crop',
    servicesProvided: [
      {
        name: 'Assembly Line Operations',
        description: 'Line operators and support staff for vehicle assembly and station-based workflows.',
        image:
          'https://images.unsplash.com/photo-1532435109783-fdb8a2be0f08?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Welding & Fabrication Support',
        description: 'Workforce support for welding, fabrication, and body-structure preparation processes.',
        image:
          'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Quality Inspection & Testing',
        description: 'Inspection teams for in-line checks, testing procedures, and defect control.',
        image:
          'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Vehicle Component Handling',
        description: 'Material and component handling workforce for optimized automotive production flow.',
        image:
          'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  'mobile-manufacturing': {
    slug: 'mobile-manufacturing',
    title: 'Mobile Manufacturing Support',
    introduction:
      'Offer manpower for mobile phone manufacturing including assembly, testing, packaging, and production line operations.',
    route: '/services/mobile-manufacturing',
    heroImage:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1800&auto=format&fit=crop',
    servicesProvided: [
      {
        name: 'Mobile Assembly & Production',
        description: 'Skilled line workforce for handset assembly and high-volume production execution.',
        image:
          'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'PCB Handling & Support',
        description: 'Support staff for PCB handling, soldering assistance, and component-safe operations.',
        image:
          'https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Device Testing & Quality Checks',
        description: 'Testing manpower for quality checks, diagnostics, and output verification.',
        image:
          'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Packaging & Dispatch Operations',
        description: 'Packaging and dispatch teams ensuring safe handling and on-time shipment readiness.',
        image:
          'https://images.unsplash.com/photo-1586528116493-ce89c513f8b0?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  'die-casting': {
    slug: 'die-casting',
    title: 'Die Casting Industry Support',
    introduction:
      'Provide workforce for die casting industries involved in metal component production and machine operations.',
    route: '/services/die-casting',
    heroImage:
      'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1800&auto=format&fit=crop',
    servicesProvided: [
      {
        name: 'Casting Machine Operation',
        description: 'Experienced manpower for casting machine setup, operation, and shift-level monitoring.',
        image:
          'https://images.unsplash.com/photo-1530973428-5bf2db2e4d71?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'CNC Machine Support',
        description: 'Skilled support teams for CNC process flow, tooling assistance, and precision output.',
        image:
          'https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Metal Finishing & Polishing',
        description: 'Workforce for finishing, deburring, and polishing of casted metal components.',
        image:
          'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Quality Inspection of Components',
        description: 'Inspection teams for dimensional checks and quality validation of die-cast parts.',
        image:
          'https://images.unsplash.com/photo-1581092162384-8987c1d64718?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  recruitment: {
    slug: 'recruitment',
    title: 'Workforce Recruitment & Deployment',
    introduction:
      'Handle recruitment, training, and deployment of manpower based on industrial requirements.',
    route: '/services/recruitment',
    heroImage:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1800&auto=format&fit=crop',
    servicesProvided: [
      {
        name: 'Candidate Sourcing & Screening',
        description: 'Role-based sourcing and screening to match workforce profiles with industry needs.',
        image:
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Training & Onboarding',
        description: 'Pre-deployment onboarding and training programs for safety and productivity readiness.',
        image:
          'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Workforce Deployment',
        description: 'Structured workforce deployment aligned to shifts, production plans, and site demands.',
        image:
          'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Attendance & Workforce Management',
        description: 'Attendance tracking and workforce management support for stable operations.',
        image:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  'housekeeping-gardening': {
    slug: 'housekeeping-gardening',
    title: 'Housekeeping & Gardening Services',
    introduction:
      'Integrated facility upkeep services that maintain clean, safe, and green environments across industrial and office spaces.',
    route: '/services/housekeeping-gardening',
    heroImage:
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1800&auto=format&fit=crop',
    servicesProvided: [
      {
        name: 'Industrial & Office Housekeeping',
        description: 'Professional housekeeping support for industrial plants and office environments.',
        image:
          'https://images.unsplash.com/photo-1527515637462-dafc04483f5e?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Waste Management & Cleaning',
        description: 'Waste handling and cleaning operations focused on hygiene and compliance.',
        image:
          'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Garden Maintenance & Landscaping',
        description: 'Landscaping and green-area maintenance to create organized and healthy surroundings.',
        image:
          'https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=1200&auto=format&fit=crop',
      },
      {
        name: 'Lawn Care & Plant Maintenance',
        description: 'Regular lawn care and plant maintenance for a clean, safe, and green workplace.',
        image:
          'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
};
