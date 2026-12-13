import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import PricingCard from "@/components/pricing/PricingCard";
import { pricingPlans } from "@/lib/studio-data";

export default function PricingPage() {
  return (
    <>
      <PageIntro
        eyebrow="A practice that fits"
        title={<>Good movement, <em>no guesswork.</em></>}
        description="Choose the rhythm that works for you. Every option includes a warm welcome and space to move at your own pace."
      />
      <section className="section section-tinted pricing-section">
        <div className="card-grid pricing-grid">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
        <p className="pricing-footnote">All prices shown are sample studio pricing. Please contact us for current offers and details.</p>
      </section>
      <section className="pricing-question">
        <div><p className="eyebrow">Not sure where to start?</p><h2>We can help you <em>find your flow.</em></h2></div>
        <Link className="button button-dark" href="/contact">Talk to our team <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
