import PageHero from "@/components/PageHero";
import { conference, fees, feeColumns, bank } from "@/content/conference";

export const metadata = { title: "Registration" };

export default function RegistrationPage() {
  return (
    <>
      <PageHero title="Registration" lead="Registration fees, payment details and the registration form." />
      <section className="section">
        <div className="wrap pair reveal-list">
          <div className="panel">
            <h3>Registration link</h3>
            <p>Register for the conference using the official registration form.</p>
            <a className="btn" href={conference.registrationUrl} target="_blank" rel="noopener noreferrer">Register now</a>
          </div>
          <div className="panel">
            <h3>Conference language</h3>
            <p>The conference presentations and deliberations will be in English.</p>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2 className="reveal">Registration fee (inclusive of 18% GST)</h2>
          <p className="muted reveal">Early-bird and late registration deadlines for 2027 will be announced soon.</p>
          {Object.entries(fees).map(([group, rows]) => (
            <div className="group table-wrap reveal" key={group} style={{ marginTop: 28 }}>
              <table>
                <caption style={{ padding: "16px 16px 4px" }}>{group}</caption>
                <thead><tr><th>Category</th>{feeColumns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                <tbody>{rows.map(([cat, ...cells]) => <tr key={cat}><td><strong>{cat}</strong></td>{cells.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap two reveal">
          <h2>Mode of payment</h2>
          <div>
            <p>Payments to be made through Online/NEFT to the bank account given below.</p>
            <div className="table-wrap">
              <table><tbody>{bank.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
