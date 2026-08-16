export interface SolutionItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  badge: string;
  category: 'elv' | 'network' | 'erp' | 'software' | 'hardware' | 'consulting';
  keyFeatures: string[];
  oemPartners: string[];
  deliverables: string[];
  idealFor: string;
  imageUrl?: string;
}

export interface OEMPartner {
  id: string;
  name: string;
  category: 'Compute & Storage' | 'Networking & Security' | 'ELV & Surveillance' | 'Power & Infrastructure';
  description: string;
  specialization: string;
  logoPlaceholder: string;
}

export interface SectorItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  solutionsProvided: string[];
  highlight: string;
  imageUrl?: string;
}

export interface ContactFormData {
  name: string;
  organization: string;
  email: string;
  phone: string;
  interest: string;
  sector: string;
  estimatedTimeline: string;
  message: string;
}

export interface UniversityErpModule {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  capabilities: string[];
  benefit: string;
}
