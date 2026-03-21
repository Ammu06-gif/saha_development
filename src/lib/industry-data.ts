import automobileManufacturingImage from '@/assets/automobile-manufacturing.avif';
import dieCastingIndustryImage from '@/assets/die-casting-industry.jpg';

export type IndustrySlug =
  | 'automobile-manufacturing-industry'
  | 'mobile-manufacturing-industry'
  | 'die-casting-industry';

export interface IndustryOverview {
  slug: IndustrySlug;
  title: string;
  description: string;
  image: string;
}

export interface IndustrySector {
  name: string;
  description: string;
  image: string;
}

export interface IndustryDetail extends IndustryOverview {
  sectors: IndustrySector[];
}

export const industryDetails: Record<IndustrySlug, IndustryDetail> = {
  'automobile-manufacturing-industry': {
    slug: 'automobile-manufacturing-industry',
    title: 'Automobile Manufacturing Industry',
    description:
      'Skilled workforce for end-to-end automotive production, from components to final assembly lines.',
    image: automobileManufacturingImage,
    sectors: [
      {
        name: 'Passenger Vehicle Manufacturing',
        description: 'Production of cars, SUVs, and electric vehicles.',
        image:
          'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Commercial Vehicle Manufacturing',
        description: 'Manufacturing of trucks, buses, and transport vehicles.',
        image:
          'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Two-Wheeler Manufacturing',
        description: 'Production of motorcycles, scooters, and electric bikes.',
        image:
          'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Auto Component Manufacturing',
        description: 'Production of engines, brakes, suspension, and transmission parts.',
        image:
          'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Automotive Electronics',
        description: 'Manufacturing sensors, dashboards, and control systems.',
        image:
          'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Electric Vehicle (EV) Manufacturing',
        description: 'Production of EVs, batteries, and motors.',
        image:
          'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Automobile Assembly Line Operations',
        description: 'Vehicle assembly, welding, painting, and finishing.',
        image:
          'https://images.unsplash.com/photo-1532435109783-fdb8a2be0f08?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  'mobile-manufacturing-industry': {
    slug: 'mobile-manufacturing-industry',
    title: 'Mobile Manufacturing Industry',
    description:
      'Reliable manpower for high-precision electronics production and high-volume assembly lines.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    sectors: [
      {
        name: 'Smartphone Manufacturing',
        description: 'Production and assembly of smartphones.',
        image:
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'PCB (Printed Circuit Board) Manufacturing',
        description: 'Manufacturing circuit boards used in devices.',
        image:
          'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Electronics Component Manufacturing',
        description: 'Production of chips, sensors, and mobile parts.',
        image:
          'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Mobile Assembly & Testing',
        description: 'Component fitting, testing, and quality checks.',
        image:
          'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Mobile Accessories Manufacturing',
        description: 'Production of chargers, earphones, batteries, and cables.',
        image:
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Semiconductor & Microchip Production',
        description: 'Manufacturing chips used in mobile devices.',
        image:
          'https://images.unsplash.com/photo-1563770660941-10a63607677f?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Consumer Electronics Manufacturing',
        description: 'Production of tablets and smart devices.',
        image:
          'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  'die-casting-industry': {
    slug: 'die-casting-industry',
    title: 'Die Casting Industry',
    description:
      'Trained workforce for precision metal casting, machining support, and quality control operations.',
    image: dieCastingIndustryImage,
    sectors: [
      {
        name: 'Aluminum Die Casting',
        description: 'Manufacturing aluminum parts for industries.',
        image:
          'https://images.unsplash.com/photo-1581091215367-59ab6dcef8a6?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Zinc Die Casting',
        description: 'Production of small precision components.',
        image:
          'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Magnesium Die Casting',
        description: 'Lightweight parts for automotive/electronics.',
        image:
          'https://images.unsplash.com/photo-1610281187838-7e7e4f1cd5df?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Automotive Die Casting Components',
        description: 'Engine parts, gearbox housings, structural components.',
        image:
          'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Industrial Machinery Components',
        description: 'Metal parts for machines and heavy equipment.',
        image:
          'https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Electronics Die Casting Components',
        description: 'Metal casings for electronic devices.',
        image:
          'https://images.unsplash.com/photo-1581092160612-7e34f4d8f13d?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Precision Metal Components Manufacturing',
        description: 'High-accuracy engineering components.',
        image:
          'https://images.unsplash.com/photo-1581092787765-e3fabf38464f?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
};

export const industriesOverview: IndustryOverview[] = Object.values(industryDetails).map((industry) => ({
  slug: industry.slug,
  title: industry.title,
  description: industry.description,
  image: industry.image,
}));
