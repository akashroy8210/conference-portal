import Image from "next/image";
import PageHero from "@/components/PageHero";
import { asset } from "@/content/conference";

export const metadata = { title: "Proceedings" };

export default function ProceedingsPage() {
  return (
    <>
      <PageHero title="Conference Proceedings" />
      <section className="section">
        <div className="wrap two reveal">
          <h2>Springer proceedings</h2>
          <div className="prose">
            <p>It is planned to publish the peer reviewed and selected papers of the conference as proceedings with Springer in their prestigious <strong>Lecture Notes in Electrical Engineering</strong> series.</p>
            <p>For detailed instructions for authors and editors of conference proceedings, visit <a href="https://www.springer.com/us/authors-editors/conference-proceedings" target="_blank" rel="noopener noreferrer">springer.com/us/authors-editors/conference-proceedings</a>.</p>
            <p>Select papers from the conference will be published by Springer as a proceedings book volume. Springer will conduct quality checks on the accepted papers and only papers that pass these checks will be published. Springer Nature does not charge any money for publication of Non-Open Access content. Abstracts/extended abstracts and short papers (less than 4 pages) are not considered for publication.</p>
            <p className="note">All communication regarding the proceedings must be directed to the conference organizers or volume editors. Paper authors should not contact Springer Nature directly.</p>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap two reveal">
          <h2>Additional publication opportunities</h2>
          <div className="prose">
            <p>The extended version of a few accepted, registered and presented papers in the conference will be invited for further review and possible publication in journal special issues and normal issues, as per the journal terms and conditions. More venues are under process.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap two reveal">
          <h2>Publishing &amp; indexing partners</h2>
          <div className="partners">
            <figure style={{ margin: 0 }}><Image src={asset("/partners/springer.png")} alt="Springer" width={180} height={56} style={{ width: "auto", height: 56 }} /><figcaption className="muted">Lecture Notes in Electrical Engineering</figcaption></figure>
            <figure style={{ margin: 0 }}><Image src={asset("/partners/scopus.png")} alt="Scopus" width={180} height={56} style={{ width: "auto", height: 56 }} /><figcaption className="muted">Indexing database</figcaption></figure>
          </div>
        </div>
      </section>
    </>
  );
}
