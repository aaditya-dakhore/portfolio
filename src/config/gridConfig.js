/**
 * Grid Configuration for <CursorGrid />
 * Fully customizable parameters for the reactive background grid.
 */
export const gridConfig = {
  // Size of each grid square in pixels (consistent across entire site)
  cellSize: 42,

  // Radius of cursor interaction zone (in pixels)
  radius: 150,

  // How long a cell stays fully lit before fading (ms)
  holdTime: 350,

  // Fade out duration for lit cells (ms)
  fadeDuration: 450,

  // Interior fill opacity of lit cells
  fillOpacity: 0.06,

  // Spotlight brightening factor around cursor (0.0 to 1.0)
  spotlight: 0.70,

  // Click pulse wave animation
  clickPulse: true,
  pulseSpeed: 600,

  // Light mode colors & opacities
  light: {
    color: '#1d4ed8',      // Concept 02 Cobalt Blue for lit cells
    gridColor: '#0a0a0a',  // Dark grid lines
    gridOpacity: 0.14,     // High contrast visibility against #faf9f6 canvas
    maxOpacity: 0.60,      // Max brightness of lit cell outline
  },

  // Dark mode colors & opacities
  dark: {
    color: '#4f8ff7',      // Accessible cobalt for dark mode
    gridColor: '#ffffff',  // White grid lines
    gridOpacity: 0.08,     // Crisp visibility against #161615 charcoal canvas
    maxOpacity: 0.65,      // Max brightness of lit cell outline
  }
}

export default gridConfig
