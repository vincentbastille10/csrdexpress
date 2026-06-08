import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "CSRDExpress — CSRDExpress",
  description: "CSRDExpress",
  keywords: "csrdexpress",
  alternates: { canonical: 'http://localhost:3000' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: "CSRDExpress — CSRDExpress",
    description: "CSRDExpress",
    url: 'http://localhost:3000',
    siteName: "CSRDExpress",
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "CSRDExpress — CSRDExpress",
    description: "CSRDExpress",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <nav className="navbar">
          <div className="container">
            <span className="logo">CSRDExpress</span>
            <div className="nav-links">
              <a href="#features">Fonctionnalités</a>
              <a href="#pricing">Tarifs</a>
              <a href="#faq">FAQ</a>
              <a href="/contact" className="btn btn-primary">Commencer</a>
            </div>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <div className="container">
            <p>&copy; {new Date().getFullYear()} CSRDExpress. Tous droits réservés.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
