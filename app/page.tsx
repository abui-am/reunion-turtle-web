import Catalog from "./catalog";
import turtlesData from "./data/turtles.json";
import type { Turtle } from "./types";

export default function Home() {
  const turtles = turtlesData as Turtle[];
  const photoCount = turtles.reduce((count, turtle) => count + turtle.sightings.reduce((total, sighting) => total + Object.keys(sighting.photos).length, 0), 0);
  return <main>
    <header className="site-header"><a className="brand" href="#top" aria-label="Reunion Turtles home"><span className="brand-mark" aria-hidden="true">RT</span><span>Reunion<br />Turtles</span></a><p>The shell-spotting<br />challenge</p><a className="source-link" href="https://www.kaggle.com/datasets/wildlifedatasets/amvrakikosturtles" target="_blank" rel="noreferrer noopener">Field archive ↗</a></header>
    <section className="hero" id="top">
      <div className="hero-copy"><p className="eyebrow"><span /> Turtle identity challenge</p><h1><span>Who&apos;s that</span><em>Turtle?</em></h1><p className="intro">Study the shell and scale patterns. Make your guess—then hit reveal to meet the turtle behind the silhouette!</p></div>
      <div className="hero-mystery" aria-hidden="true"><div className="burst"><div className="turtle-silhouette"><span className="shell" /><span className="head" /><span className="flipper front-left" /><span className="flipper front-right" /><span className="flipper back-left" /><span className="flipper back-right" /></div><strong>?</strong></div></div>
      <dl className="archive-stats" aria-label="Archive statistics"><div><dt>{turtles.length}</dt><dd>Turtles<br />to guess</dd></div><div><dt>{photoCount}</dt><dd>Profile<br />photographs</dd></div><div><dt>18</dt><dd>Years of<br />observations</dd></div></dl>
    </section>
    <Catalog turtles={turtles} />
    <footer className="site-footer"><div><span className="brand-mark" aria-hidden="true">RT</span><p>Reunion Turtles<br /><span>The shell-spotting challenge</span></p></div><p>Every turtle has a one-of-a-kind face pattern. How many can you recognize?</p><p>Data source<br /><a href="https://www.kaggle.com/datasets/wildlifedatasets/amvrakikosturtles" target="_blank" rel="noreferrer noopener">AmvrakikosTurtles — Wildlife Datasets on Kaggle ↗</a></p></footer>
  </main>;
}
