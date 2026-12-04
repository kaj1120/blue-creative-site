import { site, services } from "@/content/site";
import { caseStudies } from "@/content/cases";
import { blogPosts } from "@/content/blog";

// llms.txt (https://llmstxt.org): a plain-text summary of the site for AI assistants and answer engines.
export const dynamic = "force-static";

export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.seo.description}`,
    "",
    `${site.name} is a design and development studio based in ${site.address}, working with startups and established brands in the US market.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Case studies",
    "",
    ...caseStudies.map((c) => `- [${c.seoTitle ?? c.title}](${u(`/projects/${c.slug}`)}): ${c.tagline}`),
    "",
    "## Blog",
    "",
    ...blogPosts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.excerpt}`),
    "",
    "## Contact",
    "",
    `- [Contact form](${u("/contact")})`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
