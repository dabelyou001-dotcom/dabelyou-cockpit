/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "surface": "#f9f9fe",
        "primary": "#775a18",
        "on-secondary-container": "#626262",
        "primary-container": "#c9a55c",
        "secondary-fixed-dim": "#c7c6c6",
        "on-tertiary": "#ffffff",
        "on-primary-fixed": "#261900",
        "surface-dim": "#d9dade",
        "error": "#ba1a1a",
        "on-primary-fixed-variant": "#5c4200",
        "error-container": "#ffdad6",
        "tertiary-fixed": "#d9e2ff",
        "surface-bright": "#f9f9fe",
        "surface-container-low": "#f3f3f8",
        "on-surface": "#1a1c1f",
        "surface-container-lowest": "#ffffff",
        "on-error": "#ffffff",
        "on-secondary-fixed-variant": "#464747",
        "on-secondary-fixed": "#1b1c1c",
        "tertiary": "#4a5e8c",
        "secondary-fixed": "#e4e2e2",
        "on-primary": "#ffffff",
        "secondary": "#5e5e5e",
        "on-tertiary-container": "#293d69",
        "primary-fixed": "#ffdea2",
        "surface-container": "#ededf2",
        "surface-container-highest": "#e2e2e7",
        "primary-fixed-dim": "#e8c175",
        "on-primary-container": "#523b00",
        "on-secondary": "#ffffff",
        "secondary-container": "#e1dfdf",
        "inverse-surface": "#2e3034",
        "on-surface-variant": "#4d4639",
        "surface-variant": "#e2e2e7",
        "on-tertiary-fixed": "#001944",
        "inverse-primary": "#e8c175",
        "tertiary-container": "#95a9dc",
        "outline-variant": "#d1c5b4",
        "surface-tint": "#775a18",
        "on-background": "#1a1c1f",
        "inverse-on-surface": "#f0f0f5",
        "surface-container-high": "#e8e8ed",
        "on-error-container": "#93000a",
        "on-tertiary-fixed-variant": "#314672",
        "outline": "#7f7667",
        "tertiary-fixed-dim": "#b2c6fa",
        "background": "#f9f9fe"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"]
      }
    }
  },
  plugins: []
}
