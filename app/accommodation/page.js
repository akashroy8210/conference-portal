import PageHero from "@/components/PageHero";
import { conference, mailto } from "@/content/conference";

export const metadata = { title: "Accommodation" };

export default function AccommodationPage() {
  return (
    <>
      <PageHero title="Accommodation and Travel" />
      <section className="section">
        <div className="wrap two reveal">
          <h2>Accommodation</h2>
          <div className="prose">
            <p>The expenses towards travel and accommodation shall be borne by the participants.</p>
            <p>Details of on-campus guest house and hostel accommodation at {conference.venue} will be updated soon.</p>
            <p className="note">For accommodation, please send an email to <a href={mailto("SEISCON 2027 Accommodation")}>{conference.email}</a>.</p>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap two reveal">
          <h2>How to reach</h2>
          <div className="prose">
            <p><strong>Nearby airport:</strong> Lokpriya Gopinath Bordoloi International Airport, Guwahati.</p>
            <p><strong>Nearby railway station:</strong> Guwahati (GHY) and Kamakhya Junction (KYQ).</p>
            <p>Travel directions to the IIT Guwahati campus will be shared with registered participants.</p>
          </div>
        </div>
      </section>
    </>
  );
}
