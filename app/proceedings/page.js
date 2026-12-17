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
          <h2>IEEE Xplore proceedings</h2>
          <div className="prose">
            <p>The peer reviewed and accepted papers of the conference will be published in the <strong>IEEE Xplore</strong> digital library, which is indexed in reputed databases such as Scopus.</p>
            <p>Only papers that are accepted, registered and presented at the conference will be submitted for publication. Abstracts/extended abstracts and short papers (less than 4 pages) are not considered for publication.</p>
            <p className="note">All communication regarding the proceedings must be directed to the conference organizers. Paper authors should not contact IEEE directly.</p>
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
            <figure style={{ margin: 0 }}><a href="https://ieeexplore.ieee.org/" target="_blank" rel="noopener noreferrer" style={{ display: "block", height: 56, font: "600 28px/56px var(--sans)", color: "#00629B", textDecoration: "none" }}>IEEE Xplore</a><figcaption className="muted">Digital library</figcaption></figure>
            <figure style={{ margin: 0 }}><Image src={asset("/partners/scopus.png")} alt="Scopus" width={180} height={56} style={{ width: "auto", height: 56 }} /><figcaption className="muted">Indexing database</figcaption></figure>
          </div>
        </div>
      </section>
    </>
  );
}
