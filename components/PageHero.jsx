import Image from "next/image";
import Link from "next/link";
import { asset } from "@/content/conference";

// Banner for inner pages: campus photo, breadcrumb, title and optional lead text.
export default function PageHero({ title, lead, parent }) {
  return (
    <div className="page-hero">
      <div className="hero-bg" aria-hidden="true">
        <Image src={asset("/c427490fdcb2287bac172c4ba064b187.jpg")} alt="" fill priority sizes="100vw" />
      </div>
      <div className="wrap">
        <p className="crumbs">
          <Link href="/">Home</Link>
          {parent && <> / {parent}</>} / {title}
        </p>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </div>
  );
}
