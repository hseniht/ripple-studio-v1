import ClassCard from "@/components/classes/ClassCard";
import PageIntro from "@/components/layout/PageIntro";
import { classes } from "@/lib/studio-data";

export default function ClassesPage() {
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
          <p>New to the studio? Every class welcomes beginners. Tell your teacher it’s your first time and we’ll help you feel at home.</p>
        </div>
        <div className="card-grid class-grid class-page-grid">
          {classes.map((classItem) => (
            <ClassCard key={classItem.id} classItem={classItem} />
          ))}
        </div>
      </section>
    </>
  );
}
