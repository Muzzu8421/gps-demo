"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { categories } from "@/lib/products";

export function Logo({ light = false }: { light?: boolean }) { return <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label="Globe Packing Solutions home"><span className="logo-mark">G<span>.</span></span><span className="logo-type">GLOBE <small>PACKING SOLUTIONS</small></span></Link>; }
export function Header() {
  const [menu, setMenu] = useState(false);
  return <><div className="topbar"><div className="wrap topbar-inner"><span>THOUGHTFUL PACKAGING. LASTING IMPRESSIONS.</span><span>GLASS PACKAGING FOR EVERY POSSIBILITY <ArrowUpRight size={13}/></span></div></div><header className="header"><div className="wrap nav"><Logo/><nav className={`nav-links ${menu ? "is-open" : ""}`} aria-label="Main navigation"><Link href="/" onClick={() => setMenu(false)}>Home</Link><Link href="/#about" onClick={() => setMenu(false)}>About Us</Link><div className="nav-dropdown"><Link href="/products" onClick={() => setMenu(false)}>Our Products <ChevronDown size={14}/></Link><div className="dropdown-panel">{categories.slice(0, 8).map(c => <Link key={c} href={`/products?category=${encodeURIComponent(c)}`} onClick={() => setMenu(false)}>{c}</Link>)}<Link href="/products" onClick={() => setMenu(false)}>View all categories →</Link></div></div><Link href="/#quality" onClick={() => setMenu(false)}>Our Certificate</Link><Link href="/#contact" onClick={() => setMenu(false)}>Contact Us</Link></nav><div className="nav-actions"><Link href="/#contact" className="contact-icon" aria-label="Contact us"><MessageCircle size={20}/></Link><Link href="/#contact" className="btn btn-dark nav-quote">Get a Quote <ArrowUpRight size={16}/></Link><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}>{menu ? <X/> : <Menu/>}</button></div></div></header></>;
}
