import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { getAllProducts } from "@/lib/products";
import { categoryHref } from "@/lib/routes";

const staticRoutes = [
  "",
  "/motores",
  "/cameras",
  "/controles",
  "/acessorios",
  "/quem-somos",
  "/contato",
  "/faq",
  "/politica-de-privacidade",
  "/termos-e-condicoes",
  "/politica-de-cookies",
  "/trocas-e-devolucoes",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = getAllProducts().map((product) => ({
    url: `${siteConfig.siteUrl}${categoryHref(product.category)}/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}
