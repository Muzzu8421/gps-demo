import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
export const metadata: Metadata = { title: 'Globe Packing Solutions | Glass Jars & Bottles', description: 'Discover thoughtful glass packaging for food, beverage, personal care and more.' }
export const viewport: Viewport = { themeColor: '#f6f3ef' }
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="en" className="bg-background"><body className={`${sans.variable} ${serif.variable} font-sans antialiased`}>{children}</body></html> }
