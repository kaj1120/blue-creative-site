import { Container } from "./SectionLabel";
import { Reveal, RevealWords } from "./Reveal";

export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Container className="pt-8 md:pt-[60px]">
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1fr_450px] md:gap-16">
        <RevealWords instant as="h1" className="t-title text-blue" segments={[title]} delay={150} />
        {children && (
          <Reveal instant delay={350} className="t-p text-muted md:pt-6">
            {children}
          </Reveal>
        )}
      </div>
    </Container>
  );
}
