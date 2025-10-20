import { generateWorldDotMap, CONFIG } from './index.js'

// Example: Create a high-resolution version
async function generateHighRes() {
  // Temporarily modify config for high resolution
  const originalConfig = { ...CONFIG }

  Object.assign(CONFIG, {
    MAP_WIDTH: 2400,
    MAP_HEIGHT: 1200,
    DOT_RADIUS: 1,
    HEX_SIZE: 4,
    OUTPUT_FILE: 'world-dot-map-highres.svg',
  })

  await generateWorldDotMap()

  // Restore original config
  Object.assign(CONFIG, originalConfig)
}

// Example: Create a sparse version
async function generateSparse() {
  const originalConfig = { ...CONFIG }

  Object.assign(CONFIG, {
    DOT_RADIUS: 3,
    HEX_SIZE: 16,
    OUTPUT_FILE: 'world-dot-map-sparse.svg',
  })

  await generateWorldDotMap()

  Object.assign(CONFIG, originalConfig)
}

// Uncomment the version you want to generate:
// generateHighRes();
// generateSparse();

console.log('Example configurations available:')
console.log('- generateHighRes(): Creates a high-resolution version')
console.log('- generateSparse(): Creates a version with larger, more spaced dots')
console.log('Edit this file to uncomment and run different configurations.')
