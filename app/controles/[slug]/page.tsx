import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { getProductBySlug, getProductsByCategory } from "@/lib/products";

export function generateStaticParams() {
  return getProductsByCategory("controle").map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product || product.category !== "controle") return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/controles/${product.slug}` },
    openGraph: { images: product.images },
  };
}

export default function ControlePage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product || product.category !== "controle") notFound();

  return (
    <ProductDetail
      product={product}
      breadcrumbs={[
        { label: "Início", href: "/" },
        { label: "Controles", href: "/controles" },
        { label: product.name },
      ]}
    />
  );
}
