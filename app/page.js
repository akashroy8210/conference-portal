import Image from "next/image";
import Link from "next/link";
import Institutes from "@/components/Institutes";
import { asset, conference, tracks } from "@/content/conference";

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div className="hero-bg" aria-hidden="true">
          <Image src={asset("/IITG_administrative_bldg.jpg")} alt="" fill priority sizes="100vw" />
        </div>
        <div className="wrap">
          <p className="edition">{conference.edition} International Conference on</p>
          <h1>Sustainable Electronics and Intelligent Sensing</h1>
          <p className="acr">{conference.title}</p>
          <p className="when">{conference.venue}, {conference.dates.range}</p>
          <div className="hero-logo"><Image src={asset("/conf-logo.png")} alt="ICSEIS 2027 logo" width={230} height={230} priority /></div>
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <div className="box">
            <p className="sr-only">Jointly organised by</p>
            <Institutes />
            <dl className="facts">
              <div><dt>Dates</dt><dd>{conference.dates.range}</dd></div>
              <div><dt>Venue</dt><dd>{conference.venueShort}</dd></div>
              <div><dt>Proceedings</dt><dd>Springer, Scopus indexed</dd></div>
              <div>
                <dt>Registration</dt>
                <dd><a className="btn" href={conference.registrationUrl} target="_blank" rel="noopener noreferrer">Register now</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap two reveal">
          <h2>Overview of the conference</h2>
          <div className="prose">
            <p>
              The <strong>{conference.name} ({conference.title})</strong> aims to bring together leading academicians,
              researchers, scientists, and industry professionals from across the globe to discuss the latest innovations,
              trends, and challenges in the fields of hardware systems, artificial intelligence, and advanced
              telecommunication technologies.
            </p>
            <p>
              Jointly organised by <strong>IIT Guwahati</strong>, <strong>NIT Warangal</strong> and{" "}
              <strong>NIT Kurukshetra</strong>, this conference provides a premier platform to foster interdisciplinary
              collaboration, promote cutting-edge research, and showcase transformative solutions that empower
              next-generation intelligent and connected systems.
            </p>
            <p>
              The event will feature <strong>keynote addresses, technical paper sessions, tutorials, panel discussions,
              and industry exhibitions</strong> designed to facilitate dialogue and knowledge exchange between academia
              and industry.
            </p>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap two">
          <h2 className="reveal">Thematic areas</h2>
          <ul className="tracks reveal-list">
            {tracks.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap pair reveal-list">
          <div className="panel">
            <h3>Conference proceedings</h3>
            <p>
              The accepted papers will be published in Springer conference proceedings, which will be indexed in
              reputed databases such as Scopus. Authors of accepted papers will have the opportunity to present their
              work at the conference and engage with a global audience of experts and practitioners in the field.
            </p>
            <Link className="btn ghost" href="/proceedings">View proceedings details</Link>
          </div>
          <div className="panel">
            <h3>Awards</h3>
            <p>A best paper presentation award will be given in each track.</p>
            <Link className="btn ghost" href="/registration">See registration fees</Link>
          </div>
        </div>
      </section>
    </>
  );
}
