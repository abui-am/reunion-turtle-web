import Catalog from "./catalog";
import turtlesData from "./data/turtles.json";
import type { Turtle } from "./types";

export default function Home() {
  const turtles = turtlesData as Turtle[];
  const photoCount = turtles.reduce((count, turtle) => count + turtle.sightings.reduce((total, sighting) => total + Object.keys(sighting.photos).length, 0), 0);
  return <main>
    <header className="site-header"><a className="brand" href="#top" aria-label="Reunion Turtles home"><span className="brand-mark" aria-hidden="true">RT</span><span>Reunion<br />Turtles</span></a><p>A photographic field archive<br />from Réunion Island</p><a className="source-link" href="https://www.kaggle.com/datasets/wildlifedatasets/amvrakikosturtles" target="_blank" rel="noreferrer noopener">Data source ↗</a></header>
    <section className="hero" id="top"><div className="hero-copy"><p className="eyebrow"><span /> Marine identity archive · 2007—2024</p><h1>Every profile<br />tells a <em>story.</em></h1><p className="intro">Explore a living photographic record of green and hawksbill turtles, identified by the unique scale patterns along each side of their face.</p></div><dl className="archive-stats" aria-label="Archive statistics"><div><dt>{turtles.length}</dt><dd>Identified<br />turtles</dd></div><div><dt>{photoCount}</dt><dd>Profile<br />photographs</dd></div><div><dt>18</dt><dd>Years of<br />observations</dd></div></dl></section>
    <Catalog turtles={turtles} />
    <footer className="site-footer"><div><span className="brand-mark" aria-hidden="true">RT</span><p>Reunion Turtles<br /><span>Demo field archive</span></p></div><p>Photographic profiles help researchers recognize individual turtles without tags or invasive markers.</p><p>Data source<br /><a href="https://www.kaggle.com/datasets/wildlifedatasets/amvrakikosturtles" target="_blank" rel="noreferrer noopener">AmvrakikosTurtles — Wildlife Datasets on Kaggle ↗</a></p></footer>
  </main>;
}
