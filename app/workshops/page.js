import PageHero from "@/components/PageHero";
import WorkshopFees from "@/components/WorkshopFees";
import { conference } from "@/content/conference";

export const metadata = { title: "Workshops" };

export default function WorkshopsPage() {
  return (
    <>
      <PageHero title="Workshops" lead="Registration fees, brochures and workshop flyers." />
      <section className="section">
        <div className="wrap"><WorkshopFees /></div>
      </section>
      <section className="section white">
        <div className="wrap pair reveal-list">
          <div className="panel">
            <h3>Ready to register?</h3>
            <p>Secure your spot at the conference using the official registration form.</p>
            <a className="btn" href={conference.registrationUrl} target="_blank" rel="noopener noreferrer">Register now</a>
          </div>
          <div className="panel">
            <h3>Important links</h3>
            <p>The conference brochure, workshop &amp; tutorial brochure and individual workshop flyers for {conference.title} will be available here soon.</p>
          </div>
        </div>
      </section>
    </>
  );
}
