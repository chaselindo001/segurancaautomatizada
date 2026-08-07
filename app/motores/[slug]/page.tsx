import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { getProductBySlug, getProductsByCategory } from "@/lib/products";

export function generateStaticParams() {
  return getProductsByCategory("motor").map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product || product.category !== "motor") return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/motores/${product.slug}` },
    openGraph: { images: product.images },
  };
}

export default function MotorPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product || product.category !== "motor") notFound();

  return (
    <ProductDetail
      product={product}
      breadcrumbs={[
        { label: "Início", href: "/" },
        { label: "Motores", href: "/motores" },
        { label: product.name },
      ]}
    />
  );
}
