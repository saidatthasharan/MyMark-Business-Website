import Link from "next/link";
import { ArrowUpRight, AudioLines, BrainCircuit, ChartNoAxesCombined, ShoppingCart, UsersRound, Workflow } from "lucide-react";
import type { Product } from "@/lib/products";

const icons = { users: UsersRound, workflow: Workflow, "shopping-cart": ShoppingCart, chart: ChartNoAxesCombined, brain: BrainCircuit, audio: AudioLines };

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const Icon = icons[product.icon as keyof typeof icons];
  return <Link href={product.href} className={`product-card ${product.color}`} style={{ "--card-index": index } as React.CSSProperties}>
    <div className="product-card-top"><span className="product-icon"><Icon size={22} strokeWidth={1.8}/></span><span className="product-category">{product.category}</span><ArrowUpRight className="product-arrow" size={19}/></div>
    <h3>{product.name}</h3><h4>{product.tagline}</h4><p>{product.description}</p>
    <span className="card-discover">Discover {product.name} <ArrowUpRight size={15}/></span>
  </Link>;
}
