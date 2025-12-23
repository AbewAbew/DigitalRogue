export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface PartnerItem {
  name: string;
  description: string;
  role?: string;
}

export interface ExpertiseItem {
  label: string;
}

export interface NavLink {
  label: string;
  path: string;
}

export interface Post {
  id: string;
  created_at: string;
  title: string;
  content: string;
  excerpt?: string;
  slug: string;
  image_url?: string;
  author?: string;
  published_at?: string;
}