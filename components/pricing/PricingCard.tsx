import Link from "next/link";

export type PricingCardPlan = {
  name: string;
  description: string;
  price: string;
  currency: string;
  period: string;
  classCount: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export default function PricingCard({ plan }: { plan: PricingCardPlan }) {
  return (
    <article className={`pricing-card${plan.featured ? " pricing-card-featured" : ""}`}>
      {plan.featured && <span className="pricing-badge">A lovely place to start</span>}
      <p className="pricing-plan-name">{plan.name}</p>
      <p className="pricing-plan-description">{plan.description}</p>
      <div className="pricing-price"><span className="currency">{plan.currency}</span>{plan.price}<span className="price-period">{plan.period}</span></div>
      <p className="pricing-class-count">{plan.classCount}</p>
      <ul className="pricing-features">
        {plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
      </ul>
      <Link className={`button ${plan.featured ? "button-dark" : "button-outline"}`} href="/contact">
        {plan.cta} <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
