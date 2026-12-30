import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Products", description: "Explore MyMark business applications across CRM, ERP, procurement, revenue operations, market intelligence, and AI voice." };

export default function ProductsPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">THE MYMARK PRODUCT SUITE</span><h1>Meet the applications<br/><em>behind better business.</em></h1><p>Six focused applications. One ambitious ecosystem. Explore the MyMark tools designed to support the many sides of business.</p></div></section><section className="section"><div className="container"><div className="product-grid">{products.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div></div></section></>;
}
