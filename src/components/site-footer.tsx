import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-cta">
      <div><span className="eyebrow eyebrow-light">A BETTER WAY TO WORK</span><h2>Business is connected.<br/><em>Your tools should be, too.</em></h2></div>
      <Link href="/contact" className="button button-light">Start a conversation <ArrowUpRight size={17}/></Link>
    </div>
    <div className="footer-main">
      <div className="footer-brand-col"><Link href="/" className="brand brand-footer"><span className="brand-mark"><span/><span/><span/><span/></span><span className="brand-word">MyMark<span className="brand-dot">.</span><small>BUSINESS</small></span></Link><p>Thoughtful business applications for the work that moves you forward.</p></div>
      <div className="footer-column"><h4>Products</h4>{products.map(p=><Link key={p.slug} href={p.href}>{p.name}</Link>)}</div>
      <div className="footer-column"><h4>Explore</h4><Link href="/platform">Platform</Link><Link href="/solutions">Solutions</Link><Link href="/resources">Resources</Link><Link href="/company">Company</Link></div>
      <div className="footer-column"><h4>Connect</h4><Link href="/contact">Contact us</Link><Link href="/contact#demo">Request a demo</Link><a href="mailto:hello@mymark.business">hello@mymark.business</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} MyMark. All rights reserved.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><span>Made for business, with intention.</span></div></div>
  </footer>;
}
