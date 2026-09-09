import { cn } from "@/lib/cn";

export function SectionLabel({ children, className }: { children: string; className?: string }) {
  return <p className={cn("t-label text-ink", className)}>{children}</p>;
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-10", className)}>{children}</div>;
}
