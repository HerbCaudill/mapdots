# Dot Map - SVG World Map Generator

A minimal TypeScript project that generates an SVG world map where continents are represented by a hexagonal grid of white dots on a black background, using accurate geographic boundaries from the World Atlas.

## Features

- **Accurate continent shapes** using real geographic data from world-atlas
- Hexagonal grid pattern for aesthetic appeal
- Configurable map projection, dot size, and grid density
- Pure SVG output for crisp scaling
- Minimal dependencies

## Configuration

All settings are configurable through the `CONFIG` object in `src/index.ts`:

- `MAP_WIDTH` / `MAP_HEIGHT`: SVG canvas size
- `DOT_RADIUS`: Size of individual dots
- `HEX_SIZE`: Distance between dot centers (controls density)
- `BACKGROUND_COLOR` / `DOT_COLOR`: Color scheme
- `OUTPUT_FILE`: Name of generated SVG file

## Usage

```bash
# Generate the SVG map (runs TypeScript directly)
npm start

# Run example configurations
npm run examples

# Optional: Build to JavaScript (for distribution)
npm run build
```

The generated SVG file will be saved in the project root and can be opened in any web browser or vector graphics software.

## Dependencies

- `d3-geo`: Map projections and geographic utilities
- `world-atlas`: Accurate geographic boundaries (110m resolution)
- `topojson-client`: Convert TopoJSON to GeoJSON format
- `tsx`: Direct TypeScript execution (no build step required)
- `typescript` & `@types/*`: TypeScript compiler and type definitions
