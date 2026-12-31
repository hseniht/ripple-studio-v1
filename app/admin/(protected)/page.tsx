import { Suspense } from "react";
import { connection } from "next/server";
import { getClasses } from "@/lib/services/classes.service";
import { getUpcomingClassSessions } from "@/lib/services/class-sessions.service";
import { getInstructors } from "@/lib/services/instructors.service";
import { getPricingPackages } from "@/lib/services/pricing.service";
import { getWeeklySchedule } from "@/lib/services/schedule.service";

const malaysiaDateFormatter = new Intl.DateTimeFormat("en-MY", {
  timeZone: "Asia/Kuala_Lumpur",
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const malaysiaTimeFormatter = new Intl.DateTimeFormat("en-MY", {
  timeZone: "Asia/Kuala_Lumpur",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export default function AdminDashboardPage() {
  return (
    <section className="admin-dashboard" aria-labelledby="admin-dashboard-title">
      <header className="admin-dashboard-header">
        <p className="eyebrow">Studio team</p>
        <h1 id="admin-dashboard-title">
          A little overview, <em>all in one place.</em>
        </h1>
      </header>
      <Suspense fallback={<DashboardLoading />}>
        <DashboardData />
      </Suspense>
    </section>
  );
}

async function DashboardData() {
  await connection();

  const [
    classes,
    instructors,
    pricingPackages,
    weeklySchedule,
    upcomingSessions,
  ] = await Promise.all([
    getClasses(),
    getInstructors(),
    getPricingPackages(),
    getWeeklySchedule(),
    getUpcomingClassSessions(),
  ]);

  const metrics = [
    { label: "Active classes", value: classes.length },
    { label: "Active instructors", value: instructors.length },
    { label: "Active pricing packages", value: pricingPackages.length },
    { label: "Weekly schedule entries", value: weeklySchedule.length },
  ];

  return (
    <>
      <div className="admin-dashboard-metrics" aria-label="Studio totals">
        {metrics.map((metric) => (
          <article className="admin-metric-card" key={metric.label}>
            <p>{metric.label}</p>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </div>

      <section
        className="admin-upcoming"
        aria-labelledby="admin-upcoming-title"
      >
        <div className="admin-upcoming-heading">
          <p className="eyebrow">Coming up</p>
          <h2 id="admin-upcoming-title">Next scheduled sessions</h2>
        </div>

        {upcomingSessions.length === 0 ? (
          <div className="admin-empty-state">
            <span className="note-sparkle" aria-hidden="true">
              ✳
            </span>
            <p>There are no upcoming sessions scheduled.</p>
          </div>
        ) : (
          <div className="admin-session-table-wrap">
            <table className="admin-session-table">
              <thead>
                <tr>
                  <th scope="col">Class</th>
                  <th scope="col">Instructor</th>
                  <th scope="col">Date</th>
                  <th scope="col">Start</th>
                  <th scope="col">End</th>
                </tr>
              </thead>
              <tbody>
                {upcomingSessions.map((session) => {
                  const startsAt = new Date(session.starts_at);
                  const endsAt = new Date(session.ends_at);

                  return (
                    <tr key={session.id}>
                      <th scope="row">
                        <strong>{session.classes.name}</strong>
                        {session.classes.level && (
                          <span className="admin-session-level">
                            {session.classes.level}
                          </span>
                        )}
                      </th>
                      <td>{session.instructors.name}</td>
                      <td>{malaysiaDateFormatter.format(startsAt)}</td>
                      <td>{malaysiaTimeFormatter.format(startsAt)}</td>
                      <td>{malaysiaTimeFormatter.format(endsAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function DashboardLoading() {
  const metricLabels = [
    "Active classes",
    "Active instructors",
    "Active pricing packages",
    "Weekly schedule entries",
  ];

  return (
    <>
      <div className="admin-dashboard-metrics" aria-hidden="true">
        {metricLabels.map((label) => (
          <article className="admin-metric-card" key={label}>
            <p>{label}</p>
            <strong>…</strong>
          </article>
        ))}
      </div>

      <section
        className="admin-upcoming"
        aria-labelledby="admin-upcoming-title"
        aria-busy="true"
      >
        <div className="admin-upcoming-heading">
          <p className="eyebrow">Coming up</p>
          <h2 id="admin-upcoming-title">Next scheduled sessions</h2>
        </div>
        <div className="admin-empty-state" role="status">
          <span className="note-sparkle" aria-hidden="true">
            ✳
          </span>
          <p>Loading upcoming sessions…</p>
        </div>
      </section>
    </>
  );
}
