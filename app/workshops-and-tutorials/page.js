import PageHero from "@/components/PageHero";
import WorkshopFees from "@/components/WorkshopFees";
import { conference, mailto } from "@/content/conference";

export const metadata = { title: "Workshops & Tutorials" };

const proposalSubject = `${conference.title} Workshop/Tutorial Proposal`;
const glance = [["Venue", conference.venueShort], ["Proposals", "2–4 pages (PDF)"], ["Duration", "Half-day or Full-day"], ["Format", "Lecture / Hands-on / Panel"]];
const include = [
  "Title and 200–300 word abstract",
  "Format: Workshop (with paper submissions) or Tutorial (lecture/hands-on)",
  "Duration: Half-day (3 hrs) or Full-day (6 hrs)",
  "Organizer(s) bios, affiliations, and contact emails",
  "Target audience and expected attendance",
  "Outline of sessions, speakers, or activities",
  "Equipment/software requirements (if any)",
];
const topics = ["Hardware Design & Optimization", "VLSI & IC Design", "AI & ML for Communications", "Edge & Cloud Computing", "Reliable & Fault-Tolerant Networks", "6G & Next-Gen Technologies", "Embedded & IoT Systems", "Robotics & Automation", "Signal & Image Processing", "Cybersecurity & Privacy", "Quantum Computing & Cryptography", "Intelligent Sensors & MEMS", "Green Communications", "FPGA & Reconfigurable Computing", "TinyML & Embedded AI", "Biomedical Electronics", "Autonomous Vehicles & UAVs", "Explainable AI for Engineering"];
const dates = ["Proposal submission deadline", "Acceptance notification", "Final program confirmation", "Workshop/Tutorial day"];
const formats = [
  ["Workshop", "Includes open call for papers, peer-reviewed submissions, and presentations."],
  ["Tutorial", "Expert-led session with structured content. No paper submissions required."],
  ["Hands-on Lab", "Practical exercises using tools, hardware, or software platforms."],
  ["Panel Discussion", "Moderated discussion among invited domain experts."],
];

export default function WorkshopsTutorialsPage() {
  return (
    <>
      <PageHero
        title="Workshops & Tutorials"
        lead={`${conference.title} invites proposals for Workshops and Tutorials on cutting-edge topics in Electronics, Signals, and Embedded Intelligent Systems.`}
      />
      <section className="section">
        <div className="wrap">
          <dl className="facts panel reveal" style={{ padding: "8px 24px 20px" }}>
            {glance.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="btn-row reveal" style={{ marginTop: 20 }}>
            <a className="btn" href={mailto(proposalSubject)}>Submit a proposal</a>
            <a className="btn ghost" href="#fees">See registration fees</a>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap two reveal">
          <h2>Overview</h2>
          <div className="prose">
            <p>{conference.title} Workshops and Tutorials provide an opportunity for researchers and practitioners to explore specialized topics in depth. Workshops typically feature paper presentations and discussions, while Tutorials offer structured teaching by recognized experts, including hands-on demonstrations and interactive exercises.</p>
            <p><strong>Who should propose?</strong> Faculty, researchers, and industry professionals with expertise in a focused area are encouraged to propose a workshop or tutorial aligned with the conference themes.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two reveal">
          <h2>What to include in your proposal</h2>
          <ul className="ticks">{include.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </section>

      <section className="section white">
        <div className="wrap two reveal">
          <h2>Suggested topic areas</h2>
          <ul className="tags">{topics.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap two reveal">
          <h2>Important dates (tentative)</h2>
          <div>
            <div className="table-wrap">
              <table><tbody>{dates.map((d) => <tr key={d}><th scope="row">{d}</th><td>To be announced</td></tr>)}</tbody></table>
            </div>
            <p className="muted" style={{ marginTop: 12 }}>Exact dates will be shared after acceptance. Organizers are expected to publicize their session through their own networks.</p>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap two reveal">
          <h2>Session formats</h2>
          <div>
            <div className="table-wrap">
              <table><tbody>{formats.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            </div>
            <p className="note" style={{ marginTop: 16 }}>Hybrid or online-only formats may be considered on request. Please mention this in your proposal.</p>
          </div>
        </div>
      </section>

      <section className="section" id="fees">
        <div className="wrap"><WorkshopFees /></div>
      </section>

      <section className="section white">
        <div className="wrap pair reveal-list">
          <div className="panel">
            <h3>Conference registration</h3>
            <p>Register for the conference using the official registration form.</p>
            <a className="btn" href={conference.registrationUrl} target="_blank" rel="noopener noreferrer">Register now</a>
          </div>
          <div className="panel">
            <h3>Submit a proposal</h3>
            <p>Email a single PDF (2–4 pages) with the subject line “{proposalSubject} – [Proposed Title]”, covering all the items listed above. After acceptance, the Program Committee will coordinate with organizers to finalize scheduling, room allocation, A/V requirements, and promotion of the session.</p>
            <a className="btn ghost" href={mailto(proposalSubject)}>Email your proposal</a>
          </div>
        </div>
      </section>
    </>
  );
}
