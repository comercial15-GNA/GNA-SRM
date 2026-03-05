export type UserRole = 'admin' | 'buyer' | 'commercial' | 'supplier';

export interface User {
  id: number;
  email: string;
  role: UserRole;
  supplier_id?: number;
}

export interface Supplier {
  id: number;
  type: 'PJ' | 'PF';
  tax_id: string;
  name: string;
  trade_name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  mobile: string;
  whatsapp: string;
  email: string;
  website?: string;
  description: string;
  status: 'pending' | 'approved' | 'blocked';
  rating: number;
  categories?: TaxonomyItem[];
}

export interface TaxonomyItem {
  id: number;
  parent_id?: number;
  name: string;
}

export interface Demand {
  id: number;
  creator_id: number;
  title: string;
  description: string;
  category_id: number;
  category_name?: string;
  urgency: 'low' | 'medium' | 'high';
  response_deadline: string;
  quantity: number;
  delivery_location: string;
  status: 'open' | 'closed';
  created_at: string;
}

export interface Proposal {
  id: number;
  demand_id: number;
  supplier_id: number;
  supplier_name?: string;
  supplier_rating?: number;
  price: number;
  lead_time: number;
  shipping_cost: number;
  commercial_terms: string;
  status: 'submitted' | 'analyzing' | 'won' | 'lost';
  created_at: string;
}

export interface Evaluation {
  id: number;
  proposal_id: number;
  supplier_id: number;
  rating: number;
  quality: number;
  delivery: number;
  communication: number;
  cost_benefit: number;
  comment: string;
}
