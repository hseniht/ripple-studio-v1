import Link from "next/link";

type ClassCardItem = {
  id: string | number;
  name: string;
  duration: number;
  description: string;
  category: string;
  level: string;
  art: string | null;
};

export default function ClassCard({
  classItem,
  displayNumber,
}: {
  classItem: ClassCardItem;
  displayNumber?: number;
}) {
  const visualNumber =
    displayNumber ??
    (typeof classItem.id === "number" ? String(classItem.id).padStart(2, "0") : "");

  return (
    <article className="class-card">
      <div className={`class-card-art${classItem.art ? ` ${classItem.art}` : ""}`} aria-hidden="true">
        <span className="class-card-number">
          {typeof visualNumber === "number"
            ? String(visualNumber).padStart(2, "0")
            : visualNumber}
        </span>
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
