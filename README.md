# DinoMap Explorer

This is an interactive map application that shows the fossil locations of various dinosaurs. It's built with Next.js and uses OpenLayers for map rendering.

## Features

- **Interactive Map:** Explore dinosaur fossil locations around the world.
- **Search & Filter:** Find specific dinosaurs by species, type, or geological era.
- **Dinosaur Details:** Click on a dinosaur to see more information about it.
- **AI-Powered Classification:** Dinosaur types are classified using a Genkit AI flow.

## Getting Started

The main application logic can be found in the following files:

- `src/app/page.tsx`: The main entry point of the application.
- `src/components/dino-explorer.tsx`: The main component that orchestrates the sidebar and the map.
- `src/components/dino-map.tsx`: The OpenLayers map component.
- `src/app/actions/get-dino-data.ts`: The server action that fetches and processes the dinosaur data.
- `src/ai/flows/classify-dinosaur-type.ts`: The AI flow for classifying dinosaurs.

To run the application locally, use the following command:

```bash
npm run dev
```
