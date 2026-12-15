import Link from "next/link";
import { conference, institutes, mailto } from "@/content/conference";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h4>{conference.title}</h4>
            The Convener, {conference.title}
            {conference.address.map((line) => <span key={line}><br />{line}</span>)}
          </div>
          <div>
            <h4>Quick links</h4>
            <ul>
              {institutes.map((i) => <li key={i.url}><a href={i.url} target="_blank" rel="noopener noreferrer">{i.name}</a></li>)}
              <li><Link href="/proceedings">Conference proceedings</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            Mobile: {conference.phone}<br />
            E-mail: <a href={mailto()}>{conference.email}</a>
            <div className="btn-row" style={{ marginTop: 16 }}>
              <a className="btn ghost" style={{ color: "#fff", borderColor: "#fff" }} href={conference.registrationUrl} target="_blank" rel="noopener noreferrer">Register now</a>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>Copyright © {conference.year} {conference.title}. All rights reserved.</span>
          <span>Jointly organised by IIT Guwahati, NIT Warangal and NIT Kurukshetra</span>
        </div>
      </div>
    </footer>
  );
}
