import "server-only";

import { createClient } from "../supabase/server";

export async function getInstructors() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("instructors")
    .select("id, name, bio, image_url")
    .eq("is_active", true)
    .order("name", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch active instructors: ${error.message}`);
  }

  return data;
}
