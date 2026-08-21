# Reunion Turtles

A static visual field archive for browsing 84 identified green and hawksbill turtles across 336 profile photographs collected from 2007–2024.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The catalog is statically exported by `pnpm build` and can be deployed to Vercel without a backend.

## Refresh the catalog

```bash
node scripts/build-catalog.mjs /path/to/ReunionTurtles
```

Copy the matching species folders into `public/turtles/` whenever the source photographs change.

## Data source

[AmvrakikosTurtles — Wildlife Datasets on Kaggle](https://www.kaggle.com/datasets/wildlifedatasets/amvrakikosturtles)

This independent demonstration does not imply endorsement by Kaggle or the dataset publisher.
