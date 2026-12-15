import { conference, mailto, workshopFees } from "@/content/conference";

export default function WorkshopFees() {
  return (
    <>
      <h2 className="reveal">Workshop &amp; tutorial registration fees</h2>
      <p className="muted reveal">Select the category that applies to you to enquire or register for a workshop or tutorial.</p>
      <div className="trio reveal-list" style={{ marginTop: 24 }}>
        {workshopFees.map((f) => (
          <div className="panel" key={f.name}>
            <h3>{f.name}</h3>
            <p className="price">{f.price}</p>
            <p>{f.who}</p>
            <ul className="ticks">{f.perks.map((p) => <li key={p}>{p}</li>)}</ul>
            <a className="btn ghost" href={mailto(`${conference.title} Workshop Registration – ${f.name}`)}>Enquire by email</a>
          </div>
        ))}
      </div>
    </>
  );
}
