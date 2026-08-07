import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { getProductBySlug, getAllProducts } from "@/lib/products";

function accessoryProducts() {
  return getAllProducts().filter((p) => p.category === "cremalheira" || p.category === "fotocelula");
}

export function generateStaticParams() {
  return accessoryProducts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product || (product.category !== "cremalheira" && product.category !== "fotocelula")) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/acessorios/${product.slug}` },
    openGraph: { images: product.images },
  };
}

export default function AcessorioPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product || (product.category !== "cremalheira" && product.category !== "fotocelula")) notFound();

  return (
    <ProductDetail
      product={product}
      breadcrumbs={[
        { label: "Início", href: "/" },
        { label: "Acessórios", href: "/acessorios" },
        { label: product.name },
      ]}
    />
  );
}
