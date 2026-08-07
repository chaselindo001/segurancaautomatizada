export type GateType = "deslizante" | "basculante" | "pivotante";

export type ProductCategory = "motor" | "controle" | "cremalheira" | "fotocelula" | "camera";

export type ProductUnit = "unidade" | "metro";

export interface SpecItem {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  model: string | null;
  category: ProductCategory;
  gateType?: GateType;
  price: number;
  compareAtPrice?: number;
  unit: ProductUnit;
  minQuantity?: number;
  maxQuantity?: number;
  images: string[];
  shortDescription: string;
  description: string[];
  specifications: SpecItem[];
  compatibility: string[];
  packageContents: string[];
  warranty: string;
  featured?: boolean;
  badge?: string;
  soldCount?: number;
  tags: string[];
  crossSellIds?: string[];
  faqs?: FaqItem[];
  specsPending?: boolean;
}
