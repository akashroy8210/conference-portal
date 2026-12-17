import PageHero from "@/components/PageHero";
import { conference, mailto } from "@/content/conference";

export const metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <PageHero title="Conference Schedule" lead={`${conference.dates.range}, ${conference.venue}`} />
      <section className="section">
        <div className="wrap two reveal">
          <h2>Programme</h2>
          <div className="prose">
            <p>The detailed programme schedule for {conference.title} will be published here as a downloadable PDF closer to the conference.</p>
            <p className="note">For queries, write to us at <a href={mailto("SEISCON 2027 Schedule")}>{conference.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
