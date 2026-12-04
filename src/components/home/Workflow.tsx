import Link from "next/link";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { SmileIcon } from "@/components/Icons";
import { workflow } from "@/content/site";

/**
 * Cards are position:sticky with a staircase of top offsets (150px + i*120px on desktop),
 * so while scrolling each card folds under the next one and the last card ends on top,
 * exactly like the original's stacking effect. Near the end of the section the stack
 * collapses and scrolls away together.
 */
const cardBase = "sticky grid grid-cols-1 rounded-[20px] px-6 py-6 md:min-h-[250px] md:grid-cols-[160px_1fr] md:px-10 md:py-9";

function stickyTop(i: number) {
  return { ["--st-m" as string]: `${90 + i * 84}px`, ["--st-d" as string]: `${150 + i * 120}px` };
}

export function Workflow() {
  return (
    <section className="pt-[120px] md:pt-[200px]">
      <Container>
        <SectionLabel>[03 Workflow]</SectionLabel>
        <div className="mt-6 grid grid-cols-1 items-start gap-[60px] md:mt-10 md:grid-cols-[minmax(0,540px)_1fr] md:gap-[70px]">
          <RevealWords
            as="h2"
            className="t-h2 text-ink md:sticky md:top-[150px]"
            segments={["No guesswork, just a clear path from ", { text: "manual work → systems.", className: "text-blue" }]}
          />

          <div className="flex flex-col gap-2">
            {workflow.map((w, i) => (
              <Reveal key={w.n} variant="scale" delay={i * 50} className={`${cardBase} stack-card bg-white`} style={stickyTop(i)}>
                <p className="t-num num text-[#797979]">{w.n}</p>
                <h3 className="t-h3 mt-6 text-ink md:mt-0">{w.title}</h3>
                <p className="t-p mt-10 max-w-[510px] text-muted md:col-start-2 md:mt-[62px]">{w.body}</p>
              </Reveal>
            ))}
            <Reveal variant="scale" delay={220} className="stack-card sticky" style={stickyTop(workflow.length)}>
              <Link
                href="/contact"
                prefetch={false}
                className="grid grid-cols-1 rounded-[20px] bg-blue px-6 py-6 text-white transition-colors duration-300 hover:bg-blue-deep md:min-h-[250px] md:grid-cols-[160px_1fr] md:px-10 md:py-9"
              >
                <SmileIcon className="mt-2 h-[36px] w-[52px] md:h-[52px] md:w-[76px]" />
                <h3 className="t-h3 mt-6 md:mt-0">Contact Us</h3>
                <p className="t-p mt-10 max-w-[510px] text-white/70 md:col-start-2 md:mt-[62px]">
                  Have a vision? Let’s make a plan. Reach out and take the first step toward something great.
                </p>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
