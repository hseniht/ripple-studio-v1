import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { getInstructors } from "@/lib/services/instructors.service";

const values = [
  {
    number: "01",
    title: "Come as you are",
    description: "There’s no level to reach before you belong here. Start exactly where you are.",
  },
  {
    number: "02",
    title: "Move with care",
    description: "We make room for curiosity, rest, and listening to what your body needs today.",
  },
  {
    number: "03",
    title: "Grow together",
    description: "A good practice can ripple outward. We’re here to make a little more good in the world.",
  },
];

const instructorOrder = new Map(
  ["Maya", "Jordan", "Avery"].map((name, index) => [name.toLowerCase(), index] as const),
);

function getInstructorOrder(name: string) {
  const firstName = name.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  return instructorOrder.get(firstName) ?? instructorOrder.size;
}

function getInstructorInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.slice(0, 1))
    .join("")
    .toUpperCase();
}

export const instant = false;

export default async function AboutPage() {
  const instructors = (await getInstructors()).sort(
    (left, right) => getInstructorOrder(left.name) - getInstructorOrder(right.name),
  );

  return (
    <>
      <PageIntro
        eyebrow="A little about us"
        title={<>A softer place <em>to land.</em></>}
        description="Ripple Studio is a neighborhood space for movement, connection, and finding your own pace."
      />
      <section className="section story-section">
        <div className="story-image" role="img" aria-label="A peaceful studio with warm light and yoga mats" />
        <div className="story-copy">
          <p className="eyebrow">Our story</p>
          <h2>Wellness isn’t one-size-fits-all. <em>Neither are we.</em></h2>
          <p>
            We opened Ripple with a simple thought: what if a studio felt less
            like somewhere to prove yourself, and more like somewhere you could
            exhale?
          </p>
          <p>
            So we built a space for thoughtful movement and genuine community.
            Our teachers bring care, not pressure; our classes invite you to
            listen in, not keep up. Come for the stretch, stay for the feeling.
          </p>
          <Link className="text-link" href="/classes">Find a practice that feels right <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="section section-tinted values-section">
        <div className="section-heading">
          <p className="eyebrow">What we believe</p>
          <h2>Small shifts. <em>Good ripples.</em></h2>
        </div>
        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.number}>
              <span className="value-number">{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section teachers-section">
        <div className="teacher-note">
          <p className="eyebrow">Good people, good practice</p>
          <h2>Meet you on <em>the mat.</em></h2>
          <p>Our teachers are here to make the room feel a little more like yours.</p>
        </div>
        {instructors.map((instructor, index) => (
          <div className="teacher-card" key={instructor.id}>
            <div
              className={`teacher-avatar teacher-avatar-${index % 2 === 0 ? "one" : "two"}`}
              aria-hidden="true"
            >
              {getInstructorInitials(instructor.name)}
            </div>
            <div>
              <h3>{instructor.name}</h3>
              <p>{instructor.bio?.trim() || "Instructor"}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
