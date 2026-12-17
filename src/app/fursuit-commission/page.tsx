import ServiceLanding from "@/components/ServiceLanding";
import { generalFaqs, pricingFaqs, repairFaqs, type Faq } from "@/content/faqs";
import { planFrom } from "@/content/pricing";
import { pageMeta } from "@/lib/seo";

const path = "/fursuit-commission/";
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
// Ranking studio pages lead with prices and what to send, so the intro answers both first.
const intro = `Custom fursuit commissions from ${usd(planFrom.head)} for a head and ${usd(planFrom.fullsuit)} for a fullsuit, made from scratch around your reference sheet in any species and style. Send your ref sheet for a free quote; you get a written price before you pay, WIP photos at every stage and worldwide shipping.`;

const faq = (re: RegExp, list: Faq[] = generalFaqs) => list.filter((f) => re.test(f.q));

const faqs: Faq[] = [
  ...faq(/custom fursuit commission\?/),
  ...faq(/How much does a custom fursuit cost/, pricingFaqs),
  {
    q: "What do I need to commission a fursuit?",
    a: "A reference sheet of your character with front and back views, your measurements (head measurements for a head, full body measurements for a partial or fullsuit), and the upfront payment once you accept your quote. Clients must be 18 or older. No ref sheet yet? We can have one drawn first.",
    link: { href: "/guides/how-to-measure-for-a-fursuit/", label: "How to measure for a fursuit" },
  },
  ...faq(/request a quote|don't have a reference|prices determined|digitigrade|production take|payment arrangements|ship internationally|after I submit|18 to commission/),
  ...faq(/warranty/, repairFaqs),
  {
    q: "How do I find a fursuit maker I can trust?",
    a: "Look for a portfolio of finished suits (not only renders), WIP photos from real builds, a written quote before you pay, clear payment and refund terms, and reviews from past clients. We send WIP photos at every stage and confirm your price in writing before any payment.",
    link: { href: "/gallery/", label: "See finished fursuits" },
  },
];

export const metadata = pageMeta({
  title: "Fursuit Commissions: Custom Heads, Partials & Fullsuits",
  description: `Custom fursuit commissions: heads from ${usd(planFrom.head)}, fullsuits from ${usd(planFrom.fullsuit)}, built from your reference sheet. Free quotes, WIP photos at every stage, payment plans and worldwide shipping.`,
  path,
});

export default function Page() {
  return (
    <ServiceLanding
      path={path}
      crumb="Custom Fursuits"
      service="custom"
      eyebrow="Custom fursuit commissions"
      title="Custom Fursuit Commissions"
      intro={intro}
      tint="bg-mint-wash"
      heroSlot="S3"
      hero={{ src: "/media/work/kemono-crowned-fox-fullsuit-1.webp", width: 1200, height: 1600, alt: "Kemono-style crimson and grey fox fursuit with a teal crown marking, blue anime eyes and red-striped paws, head, hand paws and feet paws in the workshop", position: "50% 12%" }}
      traitsTitle="What you send us, and what you get"
      traits={[
        { title: "Your ref sheet", body: "Front and back views of your character. No ref sheet yet? Our artists can draw one before the build." },
        { title: "Your measurements", body: "Head measurements for a head; body measurements for a partial or fullsuit, so it's made to fit." },
        { title: "Any species & style", body: "Canines, felines, dragons, hybrids and original species, in Kemono, Toony or in between." },
        { title: "WIP photos & warranty", body: "Photos at every stage for your approval, and a 6-month warranty against manufacturing defects." },
      ]}
      faqs={faqs}
      related={[
        { href: "/fursuit-prices/", label: "Fursuit prices", body: "What affects the cost of a custom fursuit" },
        { href: "/order-process/", label: "Order process", body: "Every step from quote to your doorstep" },
        { href: "/payment-plans/", label: "Payment plans", body: "Deposits and spreading the cost" },
        { href: "/kemono-fursuits/", label: "Kemono suits", body: "Anime-inspired faces with big glossy eyes" },
        { href: "/toony-fursuits/", label: "Toony suits", body: "Bold, expressive cartoon characters" },
        { href: "/furry-ref-sheet-commissions/", label: "Need a reference sheet?", body: "Our artists can draw one before your build" },
      ]}
    />
  );
}
