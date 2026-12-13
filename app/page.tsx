import Link from "next/link";
import ClassCard from "@/components/classes/ClassCard";
import PageIntro from "@/components/layout/PageIntro";
import ScheduleTable from "@/components/schedule/ScheduleTable";
import { classes, weeklySchedule } from "@/lib/studio-data";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">A little space to come back to yourself</p>
          <h1>Find your flow.<br />Come back to you.</h1>
          <p className="hero-description">
            A welcoming neighborhood studio for movement, breath, and a softer
            kind of strength.
          </p>
          <div className="button-row">
            <Link className="button button-dark" href="/schedule">Find your class <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/about">Get to know us <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note">
            <span className="note-sparkle" aria-hidden="true">✳</span>
            <span>All bodies, all beginnings, always welcome.</span>
          </div>
        </div>
        <div className="home-hero-art" role="img" aria-label="A calm, sunlit yoga studio">
          <div className="hero-art-caption"><span>Move with intention</span><span>✳</span></div>
        </div>
        <div className="hero-side-note" aria-hidden="true">BREATHE IN · LET GO</div>
      </section>

      <section className="section section-intro">
        <div className="section-heading">
          <p className="eyebrow">A practice for real life</p>
          <h2>Make room for <em>feeling good.</em></h2>
        </div>
        <div className="intro-copy">
          <p>
            At Ripple, movement isn’t about getting it perfect. It’s about
            finding a little more ease, one breath and one class at a time.
          </p>
          <Link className="text-link" href="/about">A studio with heart <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="section section-tinted">
        <PageIntro
          eyebrow="Find your way in"
          title={<>A class for <em>every kind of day.</em></>}
          description="Some days call for a steady stretch. Some call for a little more fire. Follow what feels right."
          linkHref="/classes"
          linkLabel="Explore all classes"
          compact
        />
        <div className="card-grid class-grid">
          {classes.slice(0, 3).map((classItem) => (
            <ClassCard key={classItem.id} classItem={classItem} />
          ))}
        </div>
      </section>

      <section className="section home-schedule">
        <div className="section-heading schedule-heading">
          <p className="eyebrow">Find your moment</p>
          <h2>A little time, <em>just for you.</em></h2>
          <p className="section-description">A peek at what’s on this week. There’s always a place for you in the room.</p>
          <Link className="text-link" href="/schedule">See the full timetable <span aria-hidden="true">→</span></Link>
        </div>
        <ScheduleTable entries={weeklySchedule.slice(0, 4)} compact />
      </section>

      <section className="closing-cta">
        <span className="closing-flower" aria-hidden="true">✳</span>
        <p className="eyebrow">Your mat is waiting</p>
        <h2>Start wherever <em>you are.</em></h2>
        <p>Come as you are. We’ll take it from here, together.</p>
        <Link className="button button-light" href="/pricing">Find your first class <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
