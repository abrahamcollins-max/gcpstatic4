export type PageName = 'home' | 'about' | 'services' | 'contact';

export interface NavLink {
  label: string;
  page: PageName;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: 'ClipboardCheck' | 'FileSearch' | 'Handshake';
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
}

export interface PartnerType {
  title: string;
  description: string;
}

export interface FooterSection {
  title: string;
  links: { label: string; page?: PageName; href?: string }[];
}

export interface DetailedService {
  title: string;
  summary: string;
  details: string;
  listItems?: string[];
}