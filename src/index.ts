import * as fs from 'fs'
import * as path from 'path'
import { geoPath, geoNaturalEarth1, geoContains } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/land-110m.json'

// Configuration constants - easily tweakable
const CONFIG = {
  // Map projection and size
  MAP_WIDTH: 1200,
  MAP_HEIGHT: 600,

  // Hexagonal grid configuration
  DOT_RADIUS: 1,
  HEX_SIZE: 4, // Distance between dot centers

  // Colors
  BACKGROUND_COLOR: '#000000',
  DOT_COLOR: '#ffffff',

  // Output
  OUTPUT_FILE: 'world-dot-map.svg',
}

interface Point {
  x: number
  y: number
}

interface HexDot {
  x: number
  y: number
  isLand: boolean
}

interface MapData {
  projection: any
  worldFeatures: any[]
}

// Load and prepare world data
const loadWorldData = (): MapData => {
  try {
    // Set up the map projection
    const projection = geoNaturalEarth1()
      .scale(CONFIG.MAP_WIDTH / 6.5)
      .translate([CONFIG.MAP_WIDTH / 2, CONFIG.MAP_HEIGHT / 2])

    // Convert TopoJSON to GeoJSON features
    const geoJson = feature(world as any, world.objects.land as any) as any
    const worldFeatures = geoJson.features || [geoJson]

    console.log(`Loaded ${worldFeatures.length} land features`)

    return { projection, worldFeatures }
  } catch (error) {
    console.error('Error loading world data:', error)
    throw error
  }
}

// Generate hexagonal grid points
const generateHexagonalGrid = (): Point[] => {
  const points: Point[] = []
  const hexHeight = CONFIG.HEX_SIZE * Math.sqrt(3)
  const rowHeight = hexHeight / 2

  let rowIndex = 0
  for (let row = 0; row < CONFIG.MAP_HEIGHT; row += rowHeight) {
    const isOddRow = rowIndex % 2 === 1
    const xOffset = isOddRow ? CONFIG.HEX_SIZE / 2 : 0

    for (let col = xOffset; col < CONFIG.MAP_WIDTH; col += CONFIG.HEX_SIZE) {
      points.push({ x: col, y: row })
    }
    rowIndex++
  }
  return points
}

// Check if a point is on land
const isPointOnLand = (point: Point, mapData: MapData): boolean => {
  // Convert screen coordinates to geographic coordinates
  const geoCoord = mapData.projection.invert([point.x, point.y])
  if (!geoCoord) return false
  return mapData.worldFeatures.some(feature => geoContains(feature, geoCoord))
}

// Generate dots for the hexagonal grid
const generateDots = (mapData: MapData): HexDot[] => {
  const gridPoints = generateHexagonalGrid()

  return gridPoints.map(point => ({
    x: point.x,
    y: point.y,
    isLand: isPointOnLand(point, mapData),
  }))
}

// Generate SVG from dots
const generateSVG = (dots: HexDot[]): string => {
  const landDots = dots.filter(dot => dot.isLand)

  let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${CONFIG.MAP_WIDTH}" height="${CONFIG.MAP_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${CONFIG.BACKGROUND_COLOR}"/>
  <g id="dots">
`

  // Add dots for land areas
  landDots.forEach(dot => {
    svg += `    <circle cx="${dot.x}" cy="${dot.y}" r="${CONFIG.DOT_RADIUS}" fill="${CONFIG.DOT_COLOR}"/>
`
  })

  svg += `  </g>
</svg>`

  return svg
}

// Main generation function
const generateWorldDotMap = async (): Promise<void> => {
  console.log('Loading world data...')
  const mapData = loadWorldData()

  console.log('Generating hexagonal grid...')
  console.time('generateDots')
  const dots = generateDots(mapData)
  console.timeEnd('generateDots')

  console.log(`Generated ${dots.length} dots, ${dots.filter(d => d.isLand).length} on land`)

  console.log('Creating SVG...')
  const svg = generateSVG(dots)

  console.log(`Writing to ${CONFIG.OUTPUT_FILE}...`)
  fs.writeFileSync(CONFIG.OUTPUT_FILE, svg)

  console.log('World dot map generated successfully!')
  console.log(`Output: ${path.resolve(CONFIG.OUTPUT_FILE)}`)
}

// Main execution
async function main() {
  try {
    await generateWorldDotMap()
  } catch (error) {
    console.error('Error generating world dot map:', error)
    process.exit(1)
  }
}

main()

export { generateWorldDotMap, CONFIG }
