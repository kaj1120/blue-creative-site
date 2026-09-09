import Image from "next/image";
import { Container, SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealWords } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { chat, conversion, presenceTags } from "@/content/site";
import { cn } from "@/lib/cn";

function ChatMock() {
  return (
    <div className="relative mx-auto h-[520px] w-[300px] select-none md:absolute md:bottom-[-150px] md:left-[52%] md:h-[600px] md:w-[360px]">
      {/* phone body */}
      <div className="absolute inset-0 rounded-[52px] border-[10px] border-[#1a1a1a] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
        <div className="absolute left-1/2 top-3 h-[26px] w-[100px] -translate-x-1/2 rounded-full bg-[#1a1a1a]" />
        <div className="absolute left-7 top-4 text-[14px] font-semibold text-ink">9:41</div>
        <div className="absolute right-7 top-[18px] flex items-end gap-[3px]" aria-hidden>
          <span className="h-[5px] w-[3px] rounded-sm bg-ink" />
          <span className="h-[7px] w-[3px] rounded-sm bg-ink" />
          <span className="h-[9px] w-[3px] rounded-sm bg-ink" />
          <span className="h-[11px] w-[3px] rounded-sm bg-ink" />
          <span className="ml-1 h-[10px] w-[18px] rounded-[3px] border-[1.5px] border-ink" />
        </div>
      </div>
      {/* bubbles pop in one by one once the card is visible */}
      <div className="absolute inset-x-[-40px] top-[90px] flex flex-col gap-4 md:inset-x-[-70px] md:top-[120px] md:gap-5">
        {chat.map((c, i) => (
          <div
            key={i}
            style={{ ["--i" as string]: i }}
            className={cn(
              "chat-bubble max-w-[86%] rounded-[18px] px-4 py-3 text-[16px] font-medium leading-[1.4] tracking-[-0.04em] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] md:text-[18px]",
              c.side === "left" ? "self-start bg-[#141111] text-white" : "self-end bg-[#f4f4f4] text-ink",
            )}
          >
            <span className={cn("block", i === 0 && "-rotate-[3deg]", i === 1 && "-rotate-[1deg]", i === 2 && "-rotate-[3deg]", i === 3 && "-rotate-[2deg]")}>{c.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pill centres measured from the original card (451×415), rotation in degrees. */
const pillLayout = [
  { x: 23.1, y: 43.4, r: -3, big: false, fd: "3.8s", delay: "0s" },
  { x: 72.1, y: 43.4, r: -12, big: false, fd: "4.4s", delay: "-1.2s" },
  { x: 50.1, y: 64.4, r: -8, big: true, fd: "4.1s", delay: "-2.1s" },
  { x: 24.6, y: 83.7, r: -10, big: false, fd: "3.6s", delay: "-0.6s" },
  { x: 75.9, y: 88.1, r: -4, big: false, fd: "4.7s", delay: "-1.7s" },
];

export function Features() {
  return (
    <section className="pt-[110px] md:pt-[208px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr] md:gap-8">
          <SectionLabel>[02 Features]</SectionLabel>
          <RevealWords
            as="h2"
            className="t-h2 text-ink md:text-right"
            segments={["You’ll get more than just great", "\n", "design - ", { text: "you’ll get results.", className: "text-blue" }]}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 md:mt-[72px] md:grid-cols-3">
          {/* Left 2/3 */}
          <div className="grid grid-cols-1 gap-2 md:col-span-2 md:grid-rows-[550px_280px]">
            <Reveal variant="scale" className="relative overflow-hidden rounded-[20px] bg-white p-8 md:p-10">
              <div className="md:absolute md:bottom-10 md:left-10 md:max-w-[360px]">
                <h4 className="t-h4 text-ink">Effortless 24h Collaboration</h4>
                <p className="t-p mt-3 text-muted">Real-time updates and fast replies that make you feel like we’re right there with you.</p>
              </div>
              <div className="mt-8 md:mt-0">
                <ChatMock />
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <Reveal variant="scale" delay={80} className="flex min-h-[230px] flex-col items-center justify-center rounded-[20px] bg-blue p-8 text-center text-white">
                <p className="t-p text-white/70">Projects launched in as little as</p>
                <p className="t-big mt-1">2 weeks</p>
              </Reveal>
              <Reveal variant="scale" delay={140} className="flex min-h-[230px] flex-col justify-between rounded-[20px] bg-white p-8 md:p-10">
                <h4 className="t-h4 text-ink">Increased Sales</h4>
                <p className="t-p mt-6 text-muted">Clear messaging and conversion-focused design that drives real revenue.</p>
              </Reveal>
            </div>
          </div>

          {/* Right 1/3 */}
          <div className="grid grid-cols-1 gap-2 md:grid-rows-[409px_415px]">
            <Reveal variant="scale" delay={60} className="relative min-h-[420px] overflow-hidden rounded-[20px] bg-ink text-white">
              <Image src="/images/conversion-laptop.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 451px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/70" />
              <div className="absolute inset-x-0 top-9 text-center">
                <Counter from={conversion.from} to={conversion.to} prefix="+" suffix="%" className="num text-[84px] font-semibold leading-none tracking-[-0.04em] md:text-[96px]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                <h4 className="t-h4">Higher Conversion Rates</h4>
                <p className="t-p mt-3 text-white/70">Designs and content that keep people clicking, scrolling, and sharing.</p>
              </div>
            </Reveal>

            <Reveal variant="scale" delay={120} className="relative min-h-[419px] overflow-hidden rounded-[20px] bg-white">
              <div className="p-8 md:p-10">
                <h4 className="t-h4 text-ink">Stronger Online Presence</h4>
                <p className="t-p mt-3 text-muted">Rank higher, get found faster, and stay top-of-mind.</p>
              </div>
              {presenceTags.map((t, i) => {
                const l = pillLayout[i];
                return (
                  <span
                    key={t}
                    className="absolute"
                    style={{ left: `${l.x}%`, top: `${l.y}%`, transform: `translate(-50%, -50%) rotate(${l.r}deg)` }}
                  >
                    <span
                      className={cn(
                        "floaty inline-flex items-center whitespace-nowrap rounded-pill bg-[#f4f4f4] font-semibold tracking-[-0.04em] text-ink",
                        l.big ? "h-[42px] px-4 text-[24px] md:h-[52px] md:px-5 md:text-[30px]" : "h-[34px] px-3.5 text-[18px] md:h-[40px] md:px-4 md:text-[23px]",
                      )}
                      style={{ ["--fd" as string]: l.fd, ["--fdelay" as string]: l.delay }}
                    >
                      {t}
                    </span>
                  </span>
                );
              })}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
