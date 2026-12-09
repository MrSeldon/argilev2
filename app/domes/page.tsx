import Link from "next/link";
import { CAMPUS, WORLD } from "@/components/domes/projects";
import { Plate } from "@/components/domes/Plate";

export const metadata = {
  title: "Earth domes · Le Four Argile",
  description: "Photographs of what has been built with earth domes and vaults: the CalEarth campus in California, and places around the world.",
};

export default function DomesPage() {
  return (
    <div className="domes">
      <header className="wrap pt-6 md:pt-14">
        <Link href="/" className="link-quiet -mt-2 mb-2 d-3">
          <span aria-hidden="true">←</span> Home
        </Link>
        <div className="md:grid md:grid-cols-12 md:gap-10 md:items-end">
          <h1 className="md:col-span-5 font-serif font-light text-[3.1rem] leading-[0.98] md:text-hero tracking-tight reveal">
            Earth domes
          </h1>
          <div className="md:col-span-6 md:col-start-7 mt-5 md:mt-0 reveal reveal-1">
            <p className="text-body-lg d-2 text-pretty">
              SuperAdobe is a way of building with long bags filled with earth from the site, laid in coils
              with barbed wire between the layers. The architect Nader Khalili worked it out at CalEarth, the
              institute he founded in Hesperia, in the California desert, in 1991.
            </p>
            <p className="text-body-lg d-2 text-pretty mt-3">
              These are photographs of what has been built, there and elsewhere. Each one opens the best page
              about it.
            </p>
          </div>
        </div>
        <nav aria-label="On this page" className="mt-8 md:mt-12 border-t d-rule pt-4 flex flex-wrap gap-x-8 gap-y-1 text-body-sm">
          <a href="#campus" className="d-link inline-flex items-center min-h-11">
            The CalEarth campus ({CAMPUS.length})
          </a>
          <a href="#elsewhere" className="d-link inline-flex items-center min-h-11">
            Built elsewhere ({WORLD.length})
          </a>
          <a href="#photographs" className="d-link inline-flex items-center min-h-11">
            About the photographs
          </a>
        </nav>
      </header>

      <section className="wrap mt-10 md:mt-16 scroll-mt-24" id="campus" aria-labelledby="campus-h">
        <h2 id="campus-h" className="sr-only">
          The CalEarth campus
        </h2>
        {CAMPUS.map((p, i) => (
          <Plate key={p.id} p={p} eager={i === 0} />
        ))}
      </section>

      <section className="wrap mt-24 md:mt-40 scroll-mt-24" id="elsewhere" aria-labelledby="elsewhere-h">
        <div className="border-t d-rule pt-6 md:pt-8 mb-10 md:mb-16 md:grid md:grid-cols-12 md:gap-10 md:items-baseline">
          <h2 id="elsewhere-h" className="md:col-span-5 font-serif font-light text-[2.4rem] md:text-display-lg leading-[1.05]">
            Built elsewhere
          </h2>
          <p className="md:col-span-6 md:col-start-7 mt-3 md:mt-0 text-body-lg d-2 text-pretty">
            Lodges, schools, villages and houses, in SuperAdobe and in the older earth-dome and vault traditions
            it draws on.
          </p>
        </div>
        {WORLD.map((p) => (
          <Plate key={p.id} p={p} />
        ))}
      </section>

      <section className="wrap mt-24 md:mt-36 scroll-mt-24" id="photographs" aria-labelledby="photographs-h">
        <div className="border-t d-rule pt-6 md:pt-8 max-w-prose">
          <h2 id="photographs-h" className="font-serif text-heading-lg">
            About the photographs
          </h2>
          <p className="text-body-md d-2 mt-3 text-pretty">
            Every picture here is a photograph of a real building, credited underneath to the person or
            organisation that made it, with a link to where it comes from. Photographs with a licence named
            beside the credit are openly licensed and were only resized. The others belong to their owners and
            are shown from their own pages.
          </p>
        </div>
      </section>
    </div>
  );
}
