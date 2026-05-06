/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary-container": "#dae2fd",
        "on-primary-container": "#dfe3ff",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "surface": "#f8f9ff",
        "on-error-container": "#93000a",
        "on-surface": "#0b1c30",
        "on-background": "#0b1c30",
        "on-tertiary-container": "#72fec0",
        "secondary-fixed": "#dae2fd",
        "on-secondary-container": "#5c647a",
        "inverse-on-surface": "#eaf1ff",
        "on-tertiary-fixed": "#002113",
        "on-primary-fixed": "#001452",
        "surface-variant": "#d3e4fe",
        "secondary": "#565e74",
        "tertiary": "#005a3c",
        "inverse-primary": "#b7c4ff",
        "inverse-surface": "#213145",
        "error": "#ba1a1a",
        "surface-container-high": "#dce9ff",
        "surface-container-highest": "#d3e4fe",
        "background": "#f8f9ff",
        "primary-fixed": "#dde1ff",
        "outline-variant": "#c3c5d9",
        "on-tertiary-fixed-variant": "#005236",
        "on-primary-fixed-variant": "#0038b6",
        "on-secondary": "#ffffff",
        "surface-dim": "#cbdbf5",
        "surface-bright": "#f8f9ff",
        "on-tertiary": "#ffffff",
        "on-secondary-fixed": "#131b2e",
        "tertiary-fixed": "#6ffbbe",
        "on-secondary-fixed-variant": "#3f465c",
        "tertiary-fixed-dim": "#4edea3",
        "tertiary-container": "#007550",
        "surface-container-low": "#eff4ff",
        "secondary-fixed-dim": "#bec6e0",
        "outline": "#737688",
        "on-primary": "#ffffff",
        "surface-tint": "#004ced",
        "primary": "#003ec7",
        "primary-fixed-dim": "#b7c4ff",
        "primary-container": "#0052ff",
        "surface-container-lowest": "#ffffff",
        "on-surface-variant": "#434656",
        "surface-container": "#e5eeff"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "md": "24px",
        "xs": "4px",
        "lg": "40px",
        "base": "8px",
        "xl": "64px",
        "container-max": "1280px",
        "sm": "12px",
        "gutter": "24px"
      },
      fontFamily: {
        "title-sm": ["Inter"],
        "headline-md": ["Inter"],
        "body-sm": ["Inter"],
        "display-lg": ["Inter"],
        "label-caps": ["Inter"],
        "body-md": ["Inter"]
      },
      fontSize: {
        "title-sm": ["18px", { lineHeight: "1.4", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
        "body-sm": ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label-caps": ["12px", { lineHeight: "1", letterSpacing: "0.05em", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/container-queries')
  ],
}
