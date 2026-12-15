import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" lead="This page does not exist or has moved. Use the menu above, or go back to the home page." />
      <section className="section"><div className="wrap"><Link className="btn" href="/">Go to the home page</Link></div></section>
    </>
  );
}
