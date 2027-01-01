import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="state-screen">
      <span className="eyebrow"><i />404 / PAGE NOT FOUND</span>
      <h1>This path doesn&apos;t connect.</h1>
      <p>The page may have moved, or the address may be incomplete.</p>
      <Link className="button button-dark" href="/#home">Back to LINKUP <ArrowUpRight size={15} /></Link>
    </main>
  );
}
