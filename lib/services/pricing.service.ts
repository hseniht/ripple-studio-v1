import "server-only";

import { createClient } from "../supabase/server";

export async function getPricingPackages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pricing_packages")
    .select(
      "id, name, description, price, currency, billing_interval, class_credits, is_unlimited, validity_days, rollover_credits, features, cta_text, is_featured, display_order",
    )
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch active pricing packages: ${error.message}`);
  }

  return data;
}
