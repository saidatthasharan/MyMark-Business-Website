import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { products, productBySlug } from "@/lib/products";

export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const product = productBySlug(slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const product = productBySlug(slug); if (!product) notFound();
  return <><section className="page-hero"><div className="container"><span className="eyebrow">{product.category.toUpperCase()} · MYMARK APPLICATION</span><h1>{product.name}<br/><em>{product.tagline}</em></h1><p>{product.description}</p><div className="page-hero-actions"><Link href="/contact#demo" className="button button-primary">Discuss {product.name} <ArrowUpRight size={16}/></Link><Link href="/products" className="button button-secondary">Explore all products</Link></div></div></section><section className="section"><div className="container product-detail"><div className="detail-copy"><span className="eyebrow">WHAT IT’S DESIGNED TO SUPPORT</span><h2>Focused capabilities.<br/>Practical business value.</h2><p>Explore the areas {product.name} is designed to address. Product capabilities and availability may evolve as the MyMark ecosystem develops.</p><div className="feature-list">{product.capabilities.map((cap)=><div className="feature-row" key={cap}><span className="feature-check"><Check size={14}/></span><div><strong>{cap}</strong></div></div>)}</div><Link href="/contact" className="text-link">Talk to us about {product.name} <ArrowUpRight size={15}/></Link></div><div className="detail-visual"><div className="detail-visual-card"><span className="eyebrow">MYMARK WORKSPACE</span><h3>{product.name}</h3><p>{product.description}</p><div className="detail-pills">{product.capabilities.slice(0,4).map((cap)=><span key={cap}>{cap}</span>)}</div></div></div></div></section><section className="section section-tint"><div className="container"><div className="section-heading"><span className="eyebrow">MORE FROM MYMARK</span><h2>Explore the connected suite.</h2><p>Discover other applications across the MyMark ecosystem.</p></div><div className="product-grid">{products.filter(p=>p.slug!==product.slug).slice(0,3).map((p,i)=><article className={`product-card ${p.color}`} key={p.slug}><span className="product-category">{p.category}</span><h3>{p.name}</h3><h4>{p.tagline}</h4><p>{p.description}</p><Link className="card-discover" href={p.href}>Discover {p.name} <ArrowUpRight size={15}/></Link></article>)}</div></div></section></>;
}
