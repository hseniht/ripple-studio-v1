import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import ScheduleTable from "@/components/schedule/ScheduleTable";
import { getWeeklySchedule } from "@/lib/services/schedule.service";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Helper function to format time strings in "HH:MM" format to a more readable format with AM/PM.
function formatScheduleTime(time: string) {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?$/.exec(time);
  if (!match) {
    return "Time unavailable";
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3] ?? 0);
  if (hours > 23 || minutes > 59 || seconds > 59) {
    return "Time unavailable";
  }

  const period = hours < 12 ? "am" : "pm";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}

export const instant = false;

export default async function SchedulePage() {
  const entries = (await getWeeklySchedule()).map((entry) => ({
    id: entry.id,
    day: daysOfWeek[entry.day_of_week - 1] ?? "Unknown day",
    time: formatScheduleTime(entry.start_time),
    className: entry.classes.name,
    teacher: entry.instructors.name,
    level: entry.classes.level,
    color: entry.color,
  }));

  return (
    <>
      <PageIntro
        eyebrow="Your week, your way"
        title={<>Make a little <em>room for you.</em></>}
        description="Explore the regular weekly timetable at Ripple Studio. Pick a time, bring your curiosity, and we’ll save you a spot."
      />
      <section className="section section-tinted schedule-page-section">
        <div className="schedule-toolbar">
          <div><span className="schedule-dot" /> Weekly timetable <span className="schedule-timezone">· All times local</span></div>
          <span className="schedule-week">Monday – Sunday</span>
        </div>
        <ScheduleTable entries={entries} />
        <p className="schedule-disclaimer">Schedule is subject to change. Please contact us to confirm class availability.</p>
      </section>
      <section className="schedule-cta">
        <div><p className="eyebrow">Ready when you are</p><h2>Find a class <em>and begin.</em></h2></div>
        <Link className="button button-dark" href="/pricing">View class options <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
