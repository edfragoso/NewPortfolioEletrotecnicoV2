export const theme = {
  colors: {
    background: "#0B1420",
    surface: "#111E2C",
    surfaceSecondary: "#172638",
    primary: "#18B99D",
    primaryHover: "#13A88E",
    text: "#F1F5F9",
    textSecondary: "#A5B2C0",
    border: "#26384A",
  },

  typography: {
    heading: "'Sora', sans-serif",
    body: "'Inter', sans-serif",
  },

  spacing: {
    xs: "8px",
    sm: "16px",
    md: "24px",
    lg: "40px",
    xl: "64px",
    xxl: "96px",
  },

  radius: {
    sm: "6px",
    md: "12px",
    lg: "20px",
  },

  layout: {
    maxWidth: "1200px",
  },
} as const;

export type AppTheme = typeof theme;
