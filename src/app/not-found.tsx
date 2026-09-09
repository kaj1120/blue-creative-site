import Link from "next/link";
import { Container } from "@/components/SectionLabel";

export default function NotFound() {
  return (
    <Container className="py-[120px] text-center">
      <p className="t-title text-blue">404</p>
      <p className="t-p mt-6 text-muted">This page doesn’t exist.</p>
      <Link href="/" className="mt-8 inline-flex h-[54px] items-center gap-3 rounded-pill bg-blue px-7 text-white">
        <span className="size-[7px] rounded-full bg-white" /> Back home
      </Link>
    </Container>
  );
}
