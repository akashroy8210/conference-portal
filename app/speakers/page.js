import PageHero from "@/components/PageHero";
import { PersonGrid } from "@/components/People";
import { speakers } from "@/content/people";

export const metadata = { title: "Speakers" };

export default function SpeakersPage() {
  return (
    <>
      <PageHero title="Keynote Speakers" lead="More keynote speakers will be announced soon." />
      <section className="section">
        <div className="wrap">
          <PersonGrid people={speakers} />
        </div>
      </section>
    </>
  );
}
