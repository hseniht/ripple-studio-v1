import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import PricingCard, {
  type PricingCardPlan,
} from "@/components/pricing/PricingCard";
import { getPricingPackages } from "@/lib/services/pricing.service";

export const instant = false;

export default async function PricingPage() {
  const packages = await getPricingPackages();
  const pricingPlans = packages.map((pricingPackage) => {
    const validityDays = pricingPackage.validity_days;
    const validityAlreadyListed =
      validityDays !== null &&
      pricingPackage.features.some((feature) =>
        new RegExp(`\\b${validityDays}\\s*-?\\s*days?\\b`, "i").test(feature),
      );
    const classCount = pricingPackage.is_unlimited
      ? "Unlimited classes"
      : pricingPackage.class_credits === null
        ? "Class credits included"
        : pricingPackage.billing_interval === "monthly"
          ? `${pricingPackage.class_credits} classes each month`
          : `${pricingPackage.class_credits} class credits`;
    const currencyCode = pricingPackage.currency.trim().toUpperCase();

    return {
      id: pricingPackage.id,
      plan: {
        name: pricingPackage.name,
        description:
          pricingPackage.description?.trim() || "Package details coming soon.",
        price: pricingPackage.price.toLocaleString("en-MY", {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        }),
        currency: currencyCode === "MYR" ? "RM" : currencyCode || "Currency",
        period:
          pricingPackage.billing_interval === "one_time"
            ? "/ one-time"
            : "/ month",
        classCount:
          validityDays !== null &&
          validityDays > 0 &&
          !validityAlreadyListed
            ? `${classCount} · Valid for ${validityDays} ${
                validityDays === 1 ? "day" : "days"
              }`
            : classCount,
        features: pricingPackage.features,
        cta: pricingPackage.cta_text?.trim() || "Get Started",
        featured: pricingPackage.is_featured,
      } satisfies PricingCardPlan,
    };
  });

  return (
    <>
      <PageIntro
        eyebrow="A practice that fits"
        title={<>Good movement, <em>no guesswork.</em></>}
        description="Choose the rhythm that works for you. Every option includes a warm welcome and space to move at your own pace."
      />
      <section className="section section-tinted pricing-section">
        <div className="card-grid pricing-grid">
          {pricingPlans.map(({ id, plan }) => (
            <PricingCard key={id} plan={plan} />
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
