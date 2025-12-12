// Configuración por defecto para los componentes TinderCard
// Estos valores pueden ser sobrescritos mediante props

export const defaultEasings = {
  easeOutExpo: [0.16, 1, 0.3, 1] as [number, number, number, number],
  easeInExpo: [0.7, 0, 0.84, 0] as [number, number, number, number],
  easeInOutExpo: [0.87, 0, 0.13, 1] as [number, number, number, number],
};

export const defaultThemeColors = {
  gameSwipe: {
    left: "#fcbab6",
    neutral: "#fafafa",
    right: "#D4E0B2",
  },
};

export const defaultConfig = {
  offsetBoundary: 150,
  dragElastic: {
    desktop: 0.06,
    mobile: 0.2,
  },
  breakpoints: {
    mobile: 768,
  },
};

