import fs from "node:fs";
import path from "node:path";
import { asset, institutes } from "@/content/conference";

// Server component: shows a labelled placeholder until a logo file is added to /public.
export default function Institutes() {
  return (
    <div className="seals">
      {institutes.map((i) => {
        const hasLogo = fs.existsSync(path.join(process.cwd(), "public", i.logo));
        return (
          <a className="seal" key={i.name} href={i.url} target="_blank" rel="noopener noreferrer">
            <div className="disc">
              {hasLogo ? <img src={asset(i.logo)} alt={`${i.name} logo`} /> : <span className="ph">Logo<br />pending</span>}
            </div>
            <div>
              <h3>{i.name}</h3>
              <span>{i.place}</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
