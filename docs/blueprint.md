# **App Name**: DinoMap Explorer

## Core Features:

- PBDB Data Fetching: Fetch dinosaur data from the Paleobiology Database (PBDB) API, handling paging and filtering for coordinates.
- GeoJSON Conversion: Convert fetched data into GeoJSON format suitable for OpenLayers.
- Interactive Map Display: Display dinosaur locations on an OpenLayers map.
- Marker Information: Display species, era, and location information when a marker is clicked.
- Era Filtering: Allow users to filter dinosaurs by geological era (Triassic, Jurassic, Cretaceous).
- Dinosaur Type Filtering: Filter dinosaurs based on their type (Theropoda, Sauropoda, etc.). This can be implemented by having a tool use generative AI to determine the appropriate biological type given a dinosaur species, then exposing that to the user for filtering.
- Species Search: Enable searching for specific dinosaur species on the map.

## Style Guidelines:

- Primary color: Forest green (#38A3A5) to represent the ancient world.
- Background color: Dark gray (#333333) for a sophisticated look and to highlight map details.
- Accent color: Orange (#FF851B) for interactive elements and highlights.
- Body and headline font: 'Inter', a grotesque-style sans-serif for a modern, machined, neutral look; suitable for both headlines and body text.
- Use custom dinosaur icons for map markers to visually differentiate species or types.
- Sidebar with ShadCN UI components for filters and information, placed on the left. Map fills the remaining space.
- Subtle marker animations (e.g., pulsing) on hover to improve interactivity.