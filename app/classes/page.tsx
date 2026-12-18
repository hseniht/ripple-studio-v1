import ClassCard from "@/components/classes/ClassCard";
import PageIntro from "@/components/layout/PageIntro";
import { getClasses } from "@/lib/services/classes.service";

type ClassesPageClass = {
  id: string;
  name: string;
  category: string;
  duration: number;
  description: string;
  level: string;
  art: string | null;
};

const classOrder = ["Slow Flow", "Mat Pilates", "Hatha Yoga", "Rise & Flow"];
const classOrderByName = new Map(
  classOrder.map((name, index) => [name, index] as const),
);

// TODO: checkback this cache configuration
export const instant = false;

export default async function ClassesPage() {
  const classes: ClassesPageClass[] = (await getClasses())
    .sort(
      (left, right) =>
        (classOrderByName.get(left.name) ?? classOrder.length) -
        (classOrderByName.get(right.name) ?? classOrder.length),
    )
    .map((classItem) => ({
      id: classItem.id,
      name: classItem.name,
      category: classItem.category,
      duration: classItem.duration_minutes,
      description: classItem.description ?? "Class details coming soon.",
      level: classItem.level,
      art: classItem.art_key,
    }));

  return (
    <>
      <PageIntro
        eyebrow="Move your way"
        title={<>Find a practice <em>that feels like you.</em></>}
        description="Come for the movement you love, stay open to something new. Every class is an invitation, never a test."
      />
      <section className="section section-tinted">
        <div className="class-page-note">
          <span className="note-sparkle" aria-hidden="true">✳</span>
          <p>New to the studio? Tell your teacher it’s your first time and we’ll help you find a class and pace that feel right.</p>
        </div>
        <div className="card-grid class-grid class-page-grid">
          {classes.map((classItem, index) => (
            <ClassCard
              key={classItem.id}
              classItem={classItem}
              displayNumber={index + 1}
            />
          ))}
        </div>
      </section>
    </>
  );
}
