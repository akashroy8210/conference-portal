import PageHero from "@/components/PageHero";
import { PeopleTable } from "@/components/People";
import { committees } from "@/content/people";

export const metadata = { title: "Organizing Committee" };

export default function CommitteePage() {
  return (
    <>
      <PageHero title="Organizing Committee" parent="Committee" />
      <section className="section">
        <div className="wrap">
          {committees.map(([title, rows]) => (
            <div className="group two" key={title}>
              <h2 className="reveal">{title}</h2>
              <PeopleTable rows={rows} caption={title} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
