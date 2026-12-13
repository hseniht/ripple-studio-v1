import Link from "next/link";

const navigation = [
  { href: "/about", label: "Our story" },
  { href: "/classes", label: "Classes" },
  { href: "/pricing", label: "Pricing" },
  { href: "/schedule", label: "Schedule" },
  { href: "/contact", label: "Contact" },
];

function NavigationLinks({ className }: { className: string }) {
  return (
    <nav className={className} aria-label="Main navigation">
      {navigation.map((item) => (
        <Link href={item.href} key={item.href}>{item.label}</Link>
      ))}
    </nav>
  );
}

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Ripple Studio home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">ripple<span>studio</span></span>
        </Link>
        <NavigationLinks className="desktop-nav" />
        <Link className="header-cta" href="/schedule">Book a class <span aria-hidden="true">↗</span></Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span className="menu-icon" aria-hidden="true" /></summary>
          <NavigationLinks className="mobile-nav-links" />
        </details>
      </div>
    </header>
  );
}
