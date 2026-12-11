import Image from "next/image";
import Link from "next/link";
import Paw from "./Paw";

type Shot = { src: string; w: number; h: number; alt: string };
type Step = { title: string; body: string; main: Shot; extra: Shot[]; contain?: boolean };
type Journey = { id: string; tab: string; /** Literal so Tailwind sees it: when this panel shows. */ panel: string; refSheet: Shot; refBg: string; finished: Shot; guide: string; steps: Step[] };

const w = (name: string, width: number, height: number, alt: string): Shot => ({ src: `/media/work/${name}.webp`, w: width, h: height, alt });

// Real commissions, from ref sheet to delivery. Each has a full write-up under /guides/.
const journeys: Journey[] = [
  {
    id: "tiger",
    tab: "Toony tiger",
    panel: "group-has-[#journey-cat:checked]:hidden",
    refBg: "bg-[#7ad94b]",
    guide: "/guides/toony-tiger-fullsuit-ref-sheet-to-fursuit/",
    refSheet: w("tiger-journey-ref-sheet", 1600, 1069, "Toony tiger fursuit reference sheet: orange body with black stripes, yellow belly, blonde hair, grey cheek fluff and black ears, front, back and face views"),
    finished: w("tiger-journey-delivered-front", 1050, 1400, "Finished toony tiger fullsuit worn by its owner at home, orange with black stripes, a yellow belly, blonde hair and grey cheek fluff"),
    steps: [
      {
        title: "Reference sheet",
        body: "It starts with the client's ref sheet: colours, stripes, hair, cheek fluff and expressions. Every later step is checked against it.",
        main: w("tiger-journey-ref-sheet", 1600, 1069, "Toony tiger fursuit reference sheet: orange body with black stripes, yellow belly, blonde hair, grey cheek fluff and black ears, front, back and face views"),
        extra: [],
        contain: true,
      },
      {
        title: "Head base & patterning",
        body: "We shape the head base, wrap it and draw the seam lines, eye shape, brows and forehead spot straight from the art.",
        main: w("tiger-journey-head-base", 957, 1200, "Toony tiger fursuit head base wrapped in film, with seam lines, eye shape, brows and forehead spot drawn on"),
        extra: [w("tiger-journey-head-base-side", 1030, 1197, "Side view of the tiger head base pattern with a foam ear attached")],
      },
      {
        title: "Bodysuit pattern",
        body: "A duct-tape dummy made to the client's measurements becomes the bodysuit pattern, with every stripe placed by hand.",
        main: w("tiger-journey-body-pattern", 1050, 1400, "Duct-tape dummy for the tiger bodysuit with the belly panel, stripes and measurements drawn on, and a furred hand paw"),
        extra: [
          w("tiger-journey-body-pattern-side", 1050, 1400, "Side view of the tiger bodysuit dummy with stripes and a paper tail pattern"),
          w("tiger-journey-body-pattern-back", 1050, 1400, "Back view of the tiger bodysuit dummy with stripes marked on the back and legs"),
        ],
      },
      {
        title: "Furred & finished",
        body: "Fur is cut from the pattern, sewn and trimmed. The finished head, bodysuit and tail are checked in the studio before shipping.",
        main: w("tiger-journey-finished-studio", 986, 1400, "Finished tiger fursuit head and striped bodysuit with tail together in the studio before shipping"),
        extra: [],
      },
      {
        title: "Delivered & worn",
        body: "The suit arrives at the client's door, ready to wear, matching the character they designed.",
        main: w("tiger-journey-delivered-front", 1050, 1400, "Finished toony tiger fullsuit worn by its owner at home, orange with black stripes, a yellow belly, blonde hair and grey cheek fluff"),
        extra: [
          w("tiger-journey-delivered-pose", 1050, 1400, "Owner in the tiger fullsuit posing with paws at the cheeks"),
          w("tiger-journey-delivered-paws", 1050, 1400, "Owner wearing the tiger fullsuit with hand paws raised"),
          w("tiger-journey-delivered-side", 1050, 1400, "Side view of the worn tiger fullsuit showing the striped back and tail"),
        ],
      },
    ],
  },
  {
    id: "cat",
    tab: "Purple Kemono cat",
    panel: "hidden group-has-[#journey-cat:checked]:block",
    refBg: "bg-white",
    guide: "/guides/purple-cat-kemono-fullsuit-ref-sheet-to-fursuit/",
    refSheet: w("purple-cat-journey-ref-sheet", 1052, 1600, "Purple cat fursuit reference sheet with front and back views: black fringe, blue eye, black arm and leg stripes, black paws and a striped tail"),
    finished: w("kemono-purple-cat-fullsuit-1", 600, 1028, "Finished purple Kemono cat fullsuit with a black fringe over one eye, black stripes and a lilac belly, arms crossed"),
    steps: [
      {
        title: "Reference sheet",
        body: "Front and back views of a purple cat: black fringe over one eye, blue eye, black stripes on the arms, legs and tail.",
        main: w("purple-cat-journey-ref-sheet", 1052, 1600, "Purple cat fursuit reference sheet with front and back views: black fringe, blue eye, black arm and leg stripes, black paws and a striped tail"),
        extra: [],
        contain: true,
      },
      {
        title: "Head base & patterning",
        body: "The head base is wrapped and marked with seams, eye openings and the brow, with the pointed cat ears set on first.",
        main: w("purple-cat-journey-head-base-side", 760, 1014, "Cat fursuit head base wrapped in film with seam lines, eye openings and pointed ears, side view"),
        extra: [w("purple-cat-journey-head-base-front", 760, 1014, "Cat fursuit head base wrapped in film with the centre seam and eye shapes drawn on, front view")],
      },
      {
        title: "Furring the head",
        body: "Purple fur, then the long black fringe with purple streaks, the nose by hand and the Kemono eye last.",
        main: w("purple-cat-journey-head-eyes", 460, 1010, "Purple Kemono cat fursuit head with a black fringe and a large blue anime eye fitted"),
        extra: [w("purple-cat-journey-head-furred", 760, 1014, "Furred purple cat fursuit head with a black fringe before the eyes are fitted, nose being placed by hand")],
      },
      {
        title: "Stripes & tail",
        body: "Every black stripe is its own numbered fur panel so it lines up across the seams, and the tail is sewn in bands.",
        main: w("purple-cat-journey-arm-pattern", 760, 1014, "Purple fursuit bodysuit panel with two curved black stripe pieces sewn in and numbered"),
        extra: [
          w("purple-cat-journey-back-pattern", 760, 1014, "Back panels of a purple cat fursuit bodysuit laid out with black stripe pieces"),
          w("purple-cat-journey-tail-furred", 760, 1014, "Finished purple cat fursuit tail with lilac bands, a black stripe and a pale tip"),
        ],
      },
      {
        title: "Finished & worn",
        body: "Head, bodysuit, paws and tail are checked against the ref sheet, finished with a paw-print bandana.",
        main: w("kemono-purple-cat-fullsuit-4", 960, 1224, "Finished purple cat bodysuit on a mannequin with hand paws, feet paws and tail, the head on a stand"),
        extra: [
          w("kemono-purple-cat-fullsuit-2", 600, 1030, "Purple Kemono cat fullsuit worn, three-quarter view with arms crossed"),
          w("kemono-purple-cat-fullsuit-3", 600, 1004, "Purple Kemono cat fullsuit worn, posing with the striped tail out"),
        ],
      },
    ],
  },
];

function Panel({ j }: { j: Journey }) {
  const landscape = j.refSheet.w > j.refSheet.h;
  return (
    <div>
      {/* Side-by-side: the art and the finished suit */}
      <div className={`mt-8 grid items-center gap-4 ${landscape ? "md:grid-cols-[1.4fr_auto_1fr]" : "md:grid-cols-[1fr_auto_1fr]"}`} data-reveal>
        <figure className="toon overflow-hidden p-2">
          <Image src={j.refSheet.src} alt={j.refSheet.alt} width={j.refSheet.w} height={j.refSheet.h} sizes="(min-width: 768px) 50vw, 100vw" className={`w-full rounded-xl ${landscape ? "" : `aspect-[4/5] object-contain ${j.refBg}`}`} />
          <figcaption className="px-2 pb-1 pt-2 font-display font-bold text-forest">The ref sheet</figcaption>
        </figure>
        <span aria-hidden className="mx-auto grid h-14 w-14 rotate-90 place-items-center rounded-full border-[3px] border-forest bg-mint font-display text-2xl font-bold text-forest shadow-toon-sm md:rotate-0">
          →
        </span>
        <figure className="toon overflow-hidden p-2">
          <Image src={j.finished.src} alt={j.finished.alt} width={j.finished.w} height={j.finished.h} sizes="(min-width: 768px) 35vw, 100vw" className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_30%]" />
          <figcaption className="px-2 pb-1 pt-2 font-display font-bold text-forest">The finished fursuit</figcaption>
        </figure>
      </div>

      {/* Step by step */}
      <ol className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {j.steps.map((s, i) => (
          <li key={s.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="toon flex w-[78%] shrink-0 snap-start flex-col overflow-hidden sm:w-[45%] lg:w-auto">
            <div className="relative">
              <Image src={s.main.src} alt={s.main.alt} width={s.main.w} height={s.main.h} sizes="(min-width: 1024px) 19vw, (min-width: 640px) 45vw, 78vw" className={`aspect-[4/5] w-full ${s.contain ? `${j.refBg} object-contain` : "object-cover"}`} />
              <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full border-[3px] border-forest bg-white font-display font-bold text-forest">{i + 1}</span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <Paw className="h-4 w-4 text-mint-deep" />
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">{s.body}</p>
              {s.extra.length ? (
                <div className="mt-auto flex gap-2 pt-3">
                  {s.extra.map((x) => (
                    <Image key={x.src} src={x.src} alt={x.alt} width={x.w} height={x.h} sizes="80px" className="h-16 w-14 rounded-lg border-2 border-forest/20 object-cover" />
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <Link href={j.guide} className="btn-secondary mt-6">
        Read the full build: {j.tab} <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

/**
 * Ref sheet → WIP → finished fursuit for each real commission, switched by tabs.
 * Radio inputs + :has() keep it a server component; every build stays in the HTML.
 */
export default function BuildJourney() {
  return (
    <div className="group mt-8">
      <fieldset>
        <legend className="font-display text-lg font-bold text-forest">
          Pick a build to see how it was made <span aria-hidden>👇</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {journeys.map((j, i) => (
            <label
              key={j.id}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border-[3px] border-forest bg-white py-2 pl-2 pr-5 text-forest shadow-toon-sm transition hover:-translate-y-0.5 hover:bg-mint-light has-[:checked]:translate-y-0 has-[:checked]:bg-forest has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
            >
              <input type="radio" name="build-journey" id={`journey-${j.id}`} defaultChecked={i === 0} className="sr-only" />
              <Image src={j.finished.src} alt="" width={j.finished.w} height={j.finished.h} sizes="56px" className="h-14 w-14 shrink-0 rounded-xl border-2 border-forest/20 bg-white object-cover object-top" />
              <span className="flex flex-col text-left leading-tight">
                <span className="font-display text-lg font-bold">{j.tab}</span>
                <span className="text-sm font-semibold opacity-80 [label:has(:checked)_&]:hidden">Tap to view →</span>
                <span className="hidden text-sm font-semibold opacity-80 [label:has(:checked)_&]:inline">✓ Showing now</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {journeys.map((j) => (
        <div key={j.id} className={j.panel}>
          <Panel j={j} />
        </div>
      ))}
    </div>
  );
}
