import type { ScheduleEntry } from "@/lib/studio-data";

export default function ScheduleTable({
  entries,
  compact = false,
}: {
  entries: ScheduleEntry[];
  compact?: boolean;
}) {
  return (
    <div className={`schedule-table-wrap${compact ? " schedule-table-compact" : ""}`}>
      <table className="schedule-table">
        <thead>
          <tr><th scope="col">Day</th><th scope="col">Time</th><th scope="col">Class</th><th scope="col">Teacher</th><th scope="col">Level</th></tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <th scope="row">{entry.day}</th>
              <td className="schedule-time">{entry.time}</td>
              <td><span className={`schedule-class-dot ${entry.color}`} /><strong>{entry.className}</strong></td>
              <td>{entry.teacher}</td>
              <td><span className="schedule-level">{entry.level}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      {entries.length === 0 && <p className="schedule-empty">There are no classes to show yet.</p>}
    </div>
  );
}
