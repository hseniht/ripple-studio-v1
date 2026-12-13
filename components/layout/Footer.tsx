import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "Our story" },
  { href: "/classes", label: "Classes" },
  { href: "/pricing", label: "Pricing" },
  { href: "/schedule", label: "Timetable" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" href="/" aria-label="Ripple Studio home">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-name">ripple<span>studio</span></span>
          </Link>
          <p>A little space for movement, mindfulness, and feeling more like yourself.</p>
        </div>
        <div className="footer-links">
          <p className="eyebrow">Explore</p>
          {footerLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </div>
        <div className="footer-visit">
          <p className="eyebrow">Come say hello</p>
          <p>24 Garden Lane<br />Portland, OR 97205</p>
          <a href="mailto:hello@ripple.studio">hello@ripple.studio</a>
        </div>
        <div className="footer-social">
          <p className="eyebrow">Stay in the flow</p>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook <span aria-hidden="true">↗</span></a>
          <Link href="/admin/login">Studio team sign in <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Ripple Studio. Made for a little more ease.</span>
        <span>Move gently. Leave a good ripple.</span>
      </div>
    </footer>
  );
}
