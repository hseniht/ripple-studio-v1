import Link from "next/link";
import type { StudioClass } from "@/lib/studio-data";

export default function ClassCard({ classItem }: { classItem: StudioClass }) {
  return (
    <article className="class-card">
      <div className={`class-card-art ${classItem.art}`} aria-hidden="true">
        <span className="class-card-number">0{classItem.id}</span>
        <span className="class-art-mark">✳</span>
      </div>
      <div className="class-card-content">
        <div className="class-card-meta"><span>{classItem.category}</span><span>{classItem.duration} min</span></div>
        <h3>{classItem.name}</h3>
        <p>{classItem.description}</p>
        <div className="class-card-bottom">
          <span>{classItem.level}</span>
          <Link href="/schedule" aria-label={`View schedule for ${classItem.name}`}>Find a time <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </article>
  );
}
