import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Say hello"
        title={<>We’d love to <em>hear from you.</em></>}
        description="A question about your first class? Need help finding the right fit? There’s a real person on the other end."
      />
      <section className="section section-tinted contact-section">
        <div className="contact-details">
          <p className="eyebrow">Come on in</p>
          <h2>Your neighborhood <em>space to move.</em></h2>
          <p>We’re a fictional studio for this website demo. Here are sample contact details to help you picture your visit.</p>
          <div className="contact-detail"><span className="detail-icon" aria-hidden="true">⌖</span><div><h3>Find us</h3><p>24 Garden Lane<br />Portland, OR 97205</p></div></div>
          <div className="contact-detail"><span className="detail-icon" aria-hidden="true">↗</span><div><h3>Drop us a note</h3><p><a href="mailto:hello@ripple.studio">hello@ripple.studio</a><br />(503) 555-0148</p></div></div>
          <div className="contact-detail"><span className="detail-icon" aria-hidden="true">◷</span><div><h3>Studio hours</h3><p>Weekdays · 7am–8pm<br />Weekends · 8am–3pm</p></div></div>
        </div>
        <form className="contact-form" action="mailto:hello@ripple.studio" method="post" encType="text/plain">
          <p className="eyebrow">A note to the studio</p>
          <h2>What’s on your <em>mind?</em></h2>
          <p className="form-note">This sample form opens your email app and doesn’t store your information.</p>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" placeholder="How should we address you?" required />
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" rows={4} placeholder="Tell us a little about what you need..." required />
          <button className="button button-dark form-submit" type="submit">Send your note <span aria-hidden="true">↗</span></button>
        </form>
      </section>
      <section className="contact-bottom">
        <p>Wondering what to bring to your first class?</p>
        <Link className="text-link" href="/classes">Take a look at our classes <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
