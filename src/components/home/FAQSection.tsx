import { Container, SectionLabel } from "@/components/SectionLabel";
import { RevealWords } from "@/components/Reveal";
import { FAQ } from "@/components/FAQ";

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 pt-[120px] md:pt-[120px]">
      <Container>
        <SectionLabel>[07 FAQ]</SectionLabel>
        <div className="mt-6 grid grid-cols-1 gap-[60px] md:mt-10 md:grid-cols-[minmax(0,540px)_1fr] md:gap-[80px]">
          <RevealWords
            as="h2"
            className="t-h2 text-ink"
            segments={[{ text: "Smarter decisions", className: "text-blue" }, "\n", "start with clear answers", { text: ".", className: "text-[#878787]" }]}
          />
          <FAQ />
        </div>
      </Container>
    </section>
  );
}
