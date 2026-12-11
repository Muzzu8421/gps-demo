import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Catalogue } from "@/components/site/catalogue";
export const metadata = {title: "Our Products | Globe Packing Solutions", description: "Explore glass jars and bottles for every packaging need."};
export default async function ProductsPage({searchParams}: {searchParams: Promise<{category?: string}>}) { const {category} = await searchParams; return <><Header/><section className="page-hero"><div className="wrap"><p className="eyebrow light-eyebrow">THE GLOBE COLLECTION</p><h1>Find your <em>perfect fit.</em></h1><p>Thoughtfully chosen glass packaging for every possibility.</p><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Our Products</span></div></div></section><Catalogue initialCategory={category}/><Footer/></> }
