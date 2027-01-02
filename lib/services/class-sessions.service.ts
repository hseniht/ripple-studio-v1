import "server-only";

import { createClient } from "../supabase/server";

export async function getUpcomingClassSessions() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("class_sessions")
    .select(
      `
        id,
        session_date,
        starts_at,
        ends_at,
        capacity,
        status,
        classes!class_sessions_class_id_fkey!inner (
          id,
          name,
          level
        ),
        instructors!class_sessions_instructor_id_fkey!inner (
          id,
          name
        )
      `,
    )
    .eq("status", "scheduled")
    .gte("starts_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(5);

  if (error) {
    throw new Error(
      `Failed to fetch upcoming class sessions: ${error.message}`,
    );
  }

  return data;
}
