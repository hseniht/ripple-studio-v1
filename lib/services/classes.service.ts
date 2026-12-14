import "server-only";

import { createClient } from "../supabase/server";

export async function getClasses() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("classes")
    .select("id, name, description, duration_minutes, category, level, art_key")
    .eq("is_active", true)
    .order("name", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch active classes: ${error.message}`);
  }

  return data;
}
