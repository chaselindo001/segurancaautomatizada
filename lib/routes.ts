import { ProductCategory } from "./types";

const CATEGORY_ROUTES: Record<ProductCategory, string> = {
  motor: "/motores",
  controle: "/controles",
  cremalheira: "/acessorios",
  fotocelula: "/acessorios",
  camera: "/cameras",
};

export function categoryHref(category: ProductCategory): string {
  return CATEGORY_ROUTES[category];
}

export const mainNav = [
  { label: "Início", href: "/" },
  { label: "Motores", href: "/motores" },
  { label: "Controles", href: "/controles" },
  { label: "Câmeras", href: "/cameras" },
  { label: "Acessórios", href: "/acessorios" },
  { label: "Ajuda", href: "/faq" },
];
