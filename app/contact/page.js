import PageHero from "@/components/PageHero";
import { conference, mailto } from "@/content/conference";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" />
      <section className="section">
        <div className="wrap pair reveal-list">
          <div className="panel">
            <h3>The Convener, {conference.title}</h3>
            <p>{conference.address.map((l) => <span key={l}>{l}<br /></span>)}</p>
          </div>
          <div className="panel">
            <h3>Write or call</h3>
            <p>Mobile: {conference.phone}<br />E-mail: <a href={mailto()}>{conference.email}</a></p>
            <a className="btn" href={mailto("SEISCON 2027 Enquiry")}>Email the organizers</a>
          </div>
        </div>
      </section>
    </>
  );
}
