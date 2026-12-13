import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import ScheduleTable from "@/components/schedule/ScheduleTable";
import { weeklySchedule } from "@/lib/studio-data";

export default function SchedulePage() {
  return (
    <>
      <PageIntro
        eyebrow="Your week, your way"
        title={<>Make a little <em>room for you.</em></>}
        description="A sample week at Ripple Studio. Pick a time, bring your curiosity, and we’ll save you a spot."
      />
      <section className="section section-tinted schedule-page-section">
        <div className="schedule-toolbar">
          <div><span className="schedule-dot" /> Sample timetable <span className="schedule-timezone">· All times local</span></div>
          <span className="schedule-week">Monday – Sunday</span>
        </div>
        <ScheduleTable entries={weeklySchedule} />
        <p className="schedule-disclaimer">Timetable is sample information and may change. Contact the studio to confirm class times.</p>
      </section>
      <section className="schedule-cta">
        <div><p className="eyebrow">Ready when you are</p><h2>Find a class <em>and begin.</em></h2></div>
        <Link className="button button-dark" href="/pricing">View class options <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
