import { Hammer, Home, Construction, Layers, DoorOpen, ShieldAlert, Wrench, Building } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'Hammer' | 'Home' | 'Construction' | 'Layers' | 'DoorOpen' | 'ShieldAlert' | 'Wrench' | 'Building';
  details: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'roofing' | 'staircase' | 'doors' | 'first-fix' | 'second-fix' | 'general';
  categoryLabel: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  isSubcontractorReview: boolean;
}

export const SERVICES_DATA: Service[] = [
  {
    id: 'roofing',
    title: 'Roofing & Roof Work',
    description: 'Expert construction of traditional cut roofs, truss roofs, fascia, soffit, and dormer structures built with absolute structural precision.',
    iconName: 'Home',
    details: ['Truss Roof Installations', 'Traditional Cut & Pitch Roofs', 'Fascia, Soffit & Bargeboards', 'Dormer Window Framing']
  },
  {
    id: 'first-fix',
    title: 'First Fix Carpentry',
    description: 'The foundational framing of your build. Structuring studs, joists, and sub-floors designed to provide a durable and perfectly square backbone.',
    iconName: 'Construction',
    details: ['Timber Stud Partitions', 'Floor Joists & Chipboard Flooring', 'Ceiling Joists & Rafters', 'Structural Timber Wall Framing']
  },
  {
    id: 'second-fix',
    title: 'Second Fix Carpentry',
    description: 'Precision finishing carpentry that transforms raw structures into gorgeous, liveable spaces with immaculate joints and clean margins.',
    iconName: 'Layers',
    details: ['Skirting Boards & Architraves', 'Bespoke Moulding Installation', 'Window Board Fitting', 'Loft Hatches & Boarding']
  },
  {
    id: 'staircases',
    title: 'Staircase Remodels & Install',
    description: 'Bespoke staircase transformations. Replace dated banisters with premium oak, glass balustrades, or install complete custom stair flights.',
    iconName: 'Hammer',
    details: ['Oak & Glass Balustrade Conversions', 'Full Staircase Installations', 'Under-Stairs Smart Storage Solutions', 'Spindle & Handrail Replacements']
  },
  {
    id: 'doors',
    title: 'Doors & Windows',
    description: 'Expert hanging of internal and external doors, custom framing, and locks fitted with perfect tolerance, smooth operation, and high-quality hardware.',
    iconName: 'DoorOpen',
    details: ['Internal Door Hanging (Oak, Pine, Flush)', 'External Door & Frame Installations', 'Fire Door Fitting (FD30/FD60 compliant)', 'Lock, Handle & Ironmongery Installation']
  },
  {
    id: 'timber-framing',
    title: 'Timber Framing',
    description: 'Bespoke heavy and light-gauge timber frames for garden rooms, home extensions, structural outbuildings, and custom architectural layouts.',
    iconName: 'Building',
    details: ['Custom Home Extension Framing', 'Garden Rooms & Timber Offices', 'Carports & Outbuildings', 'Timber Cladding & Decking Joists']
  },
  {
    id: 'general-joinery',
    title: 'General Carpentry & Joinery',
    description: 'Tailored woodwork solutions covering built-in wardrobes, custom alcove shelving, kitchen worktops, and modern media walls.',
    iconName: 'Wrench',
    details: ['Custom Alcove Shelving & Media Walls', 'Built-in Wardrobes & Cupboards', 'Kitchen Units & Worktop Jointing', 'Bespoke Hardwood/Softwood Carpentry']
  },
  {
    id: 'property-maintenance',
    title: 'Property Maintenance & Repairs',
    description: 'Rapid, reliable remedial carpentry fixing creaking floors, damaged door frames, weathered external wood, or complete tenant renovations.',
    iconName: 'ShieldAlert',
    details: ['Floorboard Repairs & Creak Resolution', 'Door Realignment & Lock Upgrades', 'Dry Rot & Wet Rot Timber Replacement', 'Commercial & Domestic Remedial Work']
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-staircase',
    title: 'Bespoke Oak & Glass Staircase',
    category: 'staircase',
    categoryLabel: 'Staircase Remodel',
    image: '/images/carpentry_staircase_work_1782472277328.jpg',
    description: 'A premium oak conversion featuring solid oak posts, custom-cut glass balustrades, and soft under-tread architectural lighting.'
  },
  {
    id: 'gal-roofing',
    title: 'Traditional Timber Roof Truss Structure',
    category: 'roofing',
    categoryLabel: 'Roofing Work',
    image: '/images/carpentry_roofing_work_1782472296756.jpg',
    description: 'Heavy structural oak framing and traditional cut roof construction for an architectural extension in Jesmond.'
  },
  {
    id: 'gal-doors',
    title: 'Premium Oak Internal Doors Installation',
    category: 'doors',
    categoryLabel: 'Doors & Hardware',
    image: '/images/carpentry_doors_work_1782472316511.jpg',
    description: 'Set of internal solid oak doors fitted with modern matte black hardware, custom architraves, and precise expansion gaps.'
  },
  {
    id: 'gal-ext-frame',
    title: 'Modern Timber Garden Studio Frame',
    category: 'first-fix',
    categoryLabel: 'Timber Framing',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    description: 'Fully insulated structural wood framing for a luxury garden home office with premium structural studs.'
  },
  {
    id: 'gal-roof-detail',
    title: 'A-Frame Roof Pitched Extension',
    category: 'roofing',
    categoryLabel: 'Roofing Work',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    description: 'High-precision ceiling joists and rafter installation for an open-plan kitchen and dining area remodel.'
  },
  {
    id: 'gal-joinery-work',
    title: 'Custom Built-in Media Wall Framing',
    category: 'general',
    categoryLabel: 'General Joinery',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800&auto=format&fit=crop',
    description: 'Custom MDF stud frame media wall prepped for fireplace insertion, hidden wiring, and integrated wood slat panels.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'David Harrison',
    role: 'Project Director',
    company: 'Harrison & Sons Construction',
    content: 'Callum has been our lead subcontractor for carpentry on three major residential developments in Newcastle. His first-fix timber framing is perfectly square, his roof cuts are exceptionally precise, and he is 100% reliable. An asset to any building site.',
    rating: 5,
    isSubcontractorReview: true
  },
  {
    id: 'test-2',
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    company: 'Gosforth Residential Remodel',
    content: 'Absolutely thrilled with our staircase remodel! Callum stripped back our old dark banister and installed a gorgeous oak framework with seamless glass panels. The attention to detail is brilliant, and he left the house spotless every single day. Highly recommended!',
    rating: 5,
    isSubcontractorReview: false
  },
  {
    id: 'test-3',
    name: 'Michael Henderson',
    role: 'Site Manager',
    company: 'NE Builders Ltd',
    content: 'We use Callum for all our second-fix work. Hanging 40+ doors, fitting architraves, and skirting on tight timelines is always a challenge, but Callum delivers flawless results. He understands commercial regulations, site safety, and keeps to our rigorous schedules.',
    rating: 5,
    isSubcontractorReview: true
  },
  {
    id: 'test-4',
    name: 'James & Emily Croft',
    role: 'Homeowners',
    company: 'Jesmond Extension',
    content: 'Callum built the roof trusses for our new kitchen extension and hung all the internal fire doors. He offered great advice, was extremely professional, and his craftsmanship is outstanding. We wouldn\'t hesitate to hire him again.',
    rating: 5,
    isSubcontractorReview: false
  }
];
