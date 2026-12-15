import PageHero from "@/components/PageHero";
import { PeopleTable } from "@/components/People";
import { tpc } from "@/content/people";

export const metadata = { title: "Technical Program Committee" };

export default function TpcPage() {
  return (
    <>
      <PageHero title="Technical Program Committee" parent="Committee" />
      <section className="section">
        <div className="wrap">
          <PeopleTable rows={tpc} caption="Technical Program Committee" />
        </div>
      </section>
    </>
  );
}
