import type { DomePhoto, DomeProject } from "./projects";

/**
 * One project on the earth-domes gallery: a photo mosaic whose shape follows
 * the number of photographs, then a name, a place and one plain line. The
 * whole plate opens the best page about the project; photo credits sit
 * underneath as their own links.
 */
export function Plate({ p, eager = false }: { p: DomeProject; eager?: boolean }) {
  const n = Math.min(p.photos.length, 5);
  return (
    <article className="plate" id={p.id}>
      <a className="plate-link" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: ${p.hrefLabel} (opens in a new tab)`}>
        <div className={`mosaic mosaic-${n}`}>
          {p.photos.slice(0, 5).map((ph, i) => (
            <Frame key={ph.src} ph={ph} eager={eager && i === 0} />
          ))}
        </div>
        <div className="plate-text">
          <h3 className="plate-name">{p.name}</h3>
          <p className="plate-place">
            {p.place}
            {p.year ? `, ${p.year}` : ""}
            {p.by ? <span className="plate-by"> {p.by}</span> : null}
          </p>
          <p className="plate-line">{p.line}</p>
          <p className="plate-more">{p.hrefLabel}</p>
        </div>
      </a>
      <p className="plate-credits">
        {p.photos.length > 1 ? "Photos" : "Photo"}:{" "}
        {creditGroups(p.photos.slice(0, 5)).map((g, i, all) => (
          <span key={g.credit + g.license}>
            {g.credit}
            {g.license ? `, ${g.license}` : ""} (
            {g.items.map((it, k) => (
              <span key={it.n}>
                <a href={it.url} target="_blank" rel="noopener noreferrer" aria-label={`Source of photo ${it.n} by ${g.credit}`}>
                  {p.photos.length > 1 ? it.n : "source"}
                </a>
                {k < g.items.length - 1 ? ", " : ""}
              </span>
            ))}
            ){i < all.length - 1 ? "; " : "."}
          </span>
        ))}
      </p>
    </article>
  );
}

function Frame({ ph, eager }: { ph: DomePhoto; eager: boolean }) {
  return (
    <div className="frame">
      {/* Plain <img>: some photographs are shown from their owner's own server. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ph.src}
        alt={ph.alt}
        width={ph.w}
        height={ph.h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        style={ph.position ? { objectPosition: ph.position } : undefined}
      />
    </div>
  );
}

/** Photographs with the same credit and licence share one credit; each number links to that photo's own source page. */
function creditGroups(photos: DomePhoto[]) {
  const groups: { credit: string; license?: string; items: { n: number; url: string }[] }[] = [];
  photos.forEach((ph, i) => {
    let g = groups.find((x) => x.credit === ph.credit && x.license === ph.license);
    if (!g) groups.push((g = { credit: ph.credit, license: ph.license, items: [] }));
    g.items.push({ n: i + 1, url: ph.creditUrl });
  });
  return groups;
}
