import Link from "next/link";

export const metadata = {
  title: "Admin sign in | Ripple Studio",
};

export default function AdminLoginPage() {
  return (
    <section className="admin-login-page">
      <div className="admin-login-card">
        <Link className="brand admin-brand" href="/" aria-label="Ripple Studio home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">ripple<span>studio</span></span>
        </Link>
        <p className="eyebrow">Studio team</p>
        <h1>A little space <em>to sign in.</em></h1>
        <p className="admin-intro">The studio dashboard is just around the corner.</p>
        <form className="admin-form">
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" type="email" autoComplete="username" placeholder="you@ripple.studio" />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" placeholder="Your password" />
          <button className="button button-dark form-submit" type="button" disabled>Sign in</button>
        </form>
        <p className="demo-notice">Demo only — sign-in is not connected yet.</p>
        <Link className="text-link admin-back-link" href="/">← Back to the studio</Link>
      </div>
      <div className="admin-login-art" role="img" aria-label="Warm morning light falling into a calm yoga studio" />
    </section>
  );
}
