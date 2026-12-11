// llms.txt: a plain-text map of the site for AI assistants (ChatGPT, Perplexity, Claude).
// Google ignores it; it only helps tools that read it. Built from the same content as the pages.
import { guides } from "@/content/guides";
import { site } from "@/content/site";
import { species } from "@/content/species";

export const dynamic = "force-static";

const core: [string, string, string][] = [
  ["/fursuit-commission/", "Custom fursuit commissions", "Heads, partials and fullsuits made from your reference sheet, any species, Kemono or Toony."],
  ["/fursuit-heads/", "Fursuit heads", "Custom fursuit heads ordered on their own."],
  ["/partial-fursuits/", "Partial fursuits", "Mini and full partials: head, hand paws, tail, optional feet paws."],
  ["/full-fursuits/", "Full fursuits", "Full body fursuits with a bodysuit made to your measurements."],
  ["/fursuit-prices/", "Fursuit prices", "Starting prices and what changes the cost of a custom fursuit."],
  ["/payment-plans/", "Payment plans", "How to spread the cost of a commission."],
  ["/kemono-fursuits/", "Kemono fursuits", "Anime-style fursuits with big glossy eyes and soft faces."],
  ["/toony-fursuits/", "Toony fursuits", "Cartoon-style fursuits with bold shapes and expressions."],
  ["/fursuit-parts/", "Fursuit parts", "Paws, tails and other parts ordered separately."],
  ["/fursuit-repairs/", "Fursuit repairs", "Repairs for suits from any maker."],
  ["/furry-costumes/", "Furry costumes", "What a custom furry costume includes."],
  ["/furry-mascot-costumes/", "Furry mascot costumes", "Mascot costumes for clubs, streams and events."],
  ["/murrsuits/", "Murrsuits", "Private adult (18+) fursuit commissions."],
  ["/furry-ref-sheet-commissions/", "Ref sheet commissions", "Character reference sheets drawn before a build."],
  ["/order-process/", "Order process", "Steps from quote to delivery."],
  ["/get-a-quote/", "Get a quote", "Request a free, written fursuit quote."],
];

export function GET() {
  const link = (path: string, label: string, body: string) => `- [${label}](${site.url}${path}): ${body}`;
  const text = [
    `# ${site.name}`,
    "",
    "> Custom fursuit maker: handmade fursuit heads, partials and full fursuits built from each client's reference sheet, in Kemono or Toony style, shipped worldwide.",
    "",
    "## Commissions",
    ...core.map(([p, l, b]) => link(p, l, b)),
    "",
    "## Fursuits by species",
    link("/fursuit-species/", "All species", "Every animal we make."),
    ...species.map((s) => link(`/${s.slug}/`, s.crumb, s.description)),
    "",
    "## Guides",
    ...guides.map((g) => link(`/guides/${g.slug}/`, g.title, g.description)),
    "",
  ].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
