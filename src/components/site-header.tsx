"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { products } from "@/lib/products";

const nav = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/company" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="announcement">
        <span>Meet the MyMark ecosystem</span>
        <Link href="/products">Explore our applications <ArrowUpRight size={13} /></Link>
      </div>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="MyMark Business home">
          <span className="brand-mark"><span /><span /><span /><span /></span>
          <span className="brand-word">MyMark<span className="brand-dot">.</span><small>BUSINESS</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="nav-product-wrap">
            <button className="nav-link" aria-expanded={productsOpen} onClick={() => setProductsOpen(!productsOpen)}>Products <ChevronDown size={15} /></button>
            {productsOpen && <div className="mega-menu">
              <div className="mega-intro"><span className="eyebrow">THE MYMARK ECOSYSTEM</span><h3>Tools that move business forward.</h3><p>Explore connected applications built around the way businesses work.</p><Link href="/products" className="text-link" onClick={() => setProductsOpen(false)}>Explore all products <ArrowUpRight size={15}/></Link></div>
              <div className="mega-products">{products.map((p) => <Link key={p.slug} href={p.href} className="mega-product" onClick={() => setProductsOpen(false)}><span className={`product-mini-icon ${p.color}`}>{p.name.slice(0,1)}</span><span><strong>{p.name}</strong><small>{p.category}</small></span><ArrowUpRight size={14}/></Link>)}</div>
            </div>}
          </div>
          {nav.map((item) => <Link key={item.label} href={item.href} className="nav-link">{item.label}</Link>)}
        </nav>
        <div className="nav-actions"><Link href="/contact" className="nav-cta">Let’s talk <ArrowUpRight size={15}/></Link></div>
        <button className="mobile-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      </div>
      {mobileOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        <Link href="/products" onClick={() => setMobileOpen(false)}>Products</Link>
        {nav.map((item) => <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>)}
        <Link href="/contact" className="mobile-cta" onClick={() => setMobileOpen(false)}>Let’s talk <ArrowUpRight size={16}/></Link>
      </nav>}
    </header>
  );
}
