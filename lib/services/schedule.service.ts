import "server-only";

import { createClient } from "../supabase/server";

function addMinutesToTime(startTime: string, durationMinutes: number) {
  const [hours, minutes, seconds = 0] = startTime.split(":").map(Number);
  const secondsPerDay = 24 * 60 * 60;
  const totalSeconds =
    hours * 60 * 60 + minutes * 60 + seconds + durationMinutes * 60;
  const endTimeSeconds = totalSeconds % secondsPerDay;
  const endHours = Math.floor(endTimeSeconds / (60 * 60));
  const endMinutes = Math.floor((endTimeSeconds % (60 * 60)) / 60);
  const endSeconds = endTimeSeconds % 60;

  return `${String(endHours).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}:${String(endSeconds).padStart(2, "0")}`;
}

export async function getWeeklySchedule() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("weekly_schedule")
    .select(
      `
        id,
        day_of_week,
        start_time,
        duration_override,
        color,
        classes!weekly_schedule_class_id_fkey!inner (
          id,
          name,
          duration_minutes,
          level
        ),
        instructors!weekly_schedule_instructor_id_fkey!inner (
          id,
          name
        )
      `,
    )
    .eq("is_active", true)
    .eq("classes.is_active", true)
    .eq("instructors.is_active", true)
    .order("day_of_week", { ascending: true })
    .order("start_time", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch weekly schedule: ${error.message}`);
  }

  return data.map((entry) => ({
    ...entry,
    end_time: addMinutesToTime(
      entry.start_time,
      entry.duration_override ?? entry.classes.duration_minutes,
    ),
  }));
}
