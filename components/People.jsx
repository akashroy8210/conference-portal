import Image from "next/image";
import { asset } from "@/content/conference";

const initials = (name) => name.replace(/^(Prof|Dr|Sri|Shri)\.?\s+/i, "").split(/[\s-]+/).map((w) => w[0]).slice(0, 2).join("");

// Photo cards; without a photo the person's initials are shown. A bio, when present, opens in place.
export function PersonGrid({ people }) {
  return (
    <div className="people reveal-list">
      {people.map((p) => (
        <article className="person" key={p.name}>
          {p.photo
            ? <Image src={asset(`/people/${p.photo}`)} alt={p.name} width={120} height={120} />
            : <div className="initials" aria-hidden="true">{initials(p.name)}</div>}
          <h3>{p.name}</h3>
          <p>{p.from}</p>
          {p.bio && (
            <details>
              <summary>View bio</summary>
              <p>{p.bio}</p>
            </details>
          )}
        </article>
      ))}
    </div>
  );
}

// Name / affiliation table.
export function PeopleTable({ rows, caption }) {
  return (
    <div className="table-wrap reveal">
      <table>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead><tr><th style={{ width: "45%" }}>Name</th><th>Affiliation</th></tr></thead>
        <tbody>
          {rows.map(([name, from]) => <tr key={name + from}><td>{name}</td><td>{from}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
