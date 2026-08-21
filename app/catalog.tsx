"use client";
/* eslint-disable @next/next/no-img-element -- source images are pre-sized WebP crops in a portable static export */

import { useEffect, useMemo, useRef, useState } from "react";
import type { Turtle } from "./types";

type Species = "All" | Turtle["species"];
const speciesOptions: Species[] = ["All", "Green", "Hawksbill"];

function initialFilters(): { query: string; species: Species; year: string; turtle: string | null } {
  if (typeof window === "undefined") return { query: "", species: "All" as Species, year: "All", turtle: null as string | null };
  const params = new URLSearchParams(window.location.search);
  const candidate = params.get("species");
  return {
    query: params.get("q") ?? "",
    species: candidate === "Green" || candidate === "Hawksbill" ? candidate : "All",
    year: params.get("year") ?? "All",
    turtle: params.get("turtle"),
  };
}

export default function Catalog({ turtles }: { turtles: Turtle[] }) {
  const initial = useMemo(initialFilters, []);
  const [query, setQuery] = useState(initial.query);
  const [species, setSpecies] = useState<Species>(initial.species);
  const [year, setYear] = useState(initial.year);
  const [selectedId, setSelectedId] = useState<string | null>(initial.turtle);
  const [sightingIndex, setSightingIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const years = useMemo(() => [...new Set(turtles.flatMap((t) => t.sightings.map((s) => s.year)))].sort((a, b) => b - a), [turtles]);
  const filtered = useMemo(() => turtles.filter((turtle) => {
    const term = query.trim().toLowerCase();
    return (!term || turtle.name.toLowerCase().includes(term))
      && (species === "All" || turtle.species === species)
      && (year === "All" || turtle.sightings.some((s) => String(s.year) === year));
  }), [query, species, turtles, year]);
  const selected = turtles.find((turtle) => turtle.id === selectedId) ?? null;
  const activeSighting = selected?.sightings[sightingIndex] ?? selected?.sightings[0];

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (species !== "All") params.set("species", species);
    if (year !== "All") params.set("year", year);
    if (selectedId) params.set("turtle", selectedId);
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  }, [query, species, year, selectedId]);

  useEffect(() => {
    if (!selected) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
      if (event.key === "ArrowLeft") moveSelection(-1);
      if (event.key === "ArrowRight") moveSelection(1);
      if (event.key === "Tab") {
        const focusable = [...(dialogRef.current?.querySelectorAll<HTMLElement>("button, summary, [href], input, select, [tabindex]:not([tabindex='-1'])") ?? [])].filter((element) => !element.hasAttribute("disabled"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", onKey); previouslyFocused?.focus(); };
    // moveSelection intentionally reads the current filtered collection.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id]);

  function openTurtle(id: string) { setSightingIndex(0); setSelectedId(id); }
  function moveSelection(direction: number) {
    if (!selectedId || filtered.length < 2) return;
    const current = filtered.findIndex((turtle) => turtle.id === selectedId);
    const next = (current + direction + filtered.length) % filtered.length;
    setSightingIndex(0); setSelectedId(filtered[next].id);
  }
  function reset() { setQuery(""); setSpecies("All"); setYear("All"); }

  return <>
    <section className="catalog-shell" aria-label="Turtle catalog">
      <div className="filters">
        <label className="search-field">
          <span className="sr-only">Search turtles by name</span><span aria-hidden="true">⌕</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by turtle name…" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
        </label>
        <div className="species-tabs" aria-label="Filter by species">
          {speciesOptions.map((option) => <button type="button" key={option} className={species === option ? "active" : ""} onClick={() => setSpecies(option)} aria-pressed={species === option}>{option}{option !== "All" && " turtles"}</button>)}
        </div>
        <label className="year-filter"><span>Observed in</span><select value={year} onChange={(e) => setYear(e.target.value)}><option>All</option>{years.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="results-heading"><p><strong>{filtered.length}</strong> {filtered.length === 1 ? "turtle" : "turtles"} in view</p>{(query || species !== "All" || year !== "All") && <button type="button" onClick={reset}>Reset filters</button>}</div>
      {filtered.length ? <div className="turtle-grid">{filtered.map((turtle) =>
        <button className="turtle-card" type="button" key={turtle.id} onClick={() => openTurtle(turtle.id)}>
          <span className="card-image"><img src={turtle.primaryPhoto} alt={`${turtle.name}, ${turtle.species.toLowerCase()} turtle profile`} loading="lazy" /><span className={`species-badge ${turtle.species.toLowerCase()}`}>{turtle.species}</span><span className="view-cue" aria-hidden="true">View profile ↗</span></span>
          <span className="card-copy"><strong>{turtle.name}</strong><span>{turtle.firstYear}—{turtle.lastYear}</span><span>{turtle.sightings.length} documented encounters</span></span>
        </button>)}</div>
      : <div className="empty-state"><span aria-hidden="true">◌</span><h2>No turtles surfaced</h2><p>Try another name, species, or observation year.</p><button type="button" onClick={reset}>Clear all filters</button></div>}
    </section>

    {selected && activeSighting && <div className="dialog-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setSelectedId(null)}>
      <section ref={dialogRef} className="turtle-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <header className="dialog-header"><div><span className={`species-kicker ${selected.species.toLowerCase()}`}>{selected.species} turtle</span><h2 id="dialog-title">{selected.name}</h2><p>{selected.sightings.length} encounters · {selected.firstYear}—{selected.lastYear}</p></div><button ref={closeRef} className="icon-button" type="button" onClick={() => setSelectedId(null)} aria-label="Close turtle profile">×</button></header>
        <div className="sighting-picker" role="group" aria-label="Choose a sighting">{selected.sightings.map((sighting, index) => <button type="button" key={sighting.date} className={index === sightingIndex ? "active" : ""} onClick={() => setSightingIndex(index)}><strong>{sighting.year}</strong><span>{new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(`${sighting.date}T12:00:00`))}</span></button>)}</div>
        <div className="photo-comparison">{(["left", "right"] as const).map((side) => {
          const photo = activeSighting.photos[side];
          return <article className="profile-photo" key={side}><div className="photo-label"><span>{side} profile</span><span>PO {photo?.po ?? "—"}</span></div>{photo ? <img src={photo.path} alt={`${selected.name}, ${side} profile photographed in ${activeSighting.year}`} /> : <div className="missing-photo">No {side} profile</div>}{photo && <details><summary>Identification codes <span>{photo.idCodes.length}</span></summary><p>{photo.idCodes.join(" · ")}</p></details>}</article>;
        })}</div>
        <footer className="dialog-footer"><p>Observed {new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(`${activeSighting.date}T12:00:00`))}</p><div><button type="button" onClick={() => moveSelection(-1)} aria-label="Previous turtle">←</button><span>{filtered.findIndex((t) => t.id === selected.id) + 1} / {filtered.length}</span><button type="button" onClick={() => moveSelection(1)} aria-label="Next turtle">→</button></div></footer>
      </section>
    </div>}
  </>;
}
