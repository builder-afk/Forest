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
        // Clean white theme with black actions and a light lime accent
        "surface": "#FFFFFF",
        "background": "#FFFFFF",
        "on-surface": "#000000",
        "on-surface-variant": "#525252",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#FAFAFA",
        "surface-container": "#F5F5F5",
        "surface-container-high": "#E5E5E5",
        "surface-container-highest": "#D4D4D4",
        "surface-variant": "#F5F5F5",

        "primary": "#000000",
        "on-primary": "#FFFFFF",
        "primary-container": "#D9F99D",
        "on-primary-fixed": "#000000",
        "on-primary-container": "#000000",
        "primary-fixed": "#D9F99D",

        "secondary": "#E63946",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#E63946",
        "on-secondary-container": "#FFFFFF",

        "tertiary": "#000000",
        "on-tertiary": "#FFFFFF",
        "tertiary-container": "#F5F5F5",
        "on-tertiary-container": "#000000",

        "inverse-surface": "#000000",
        "inverse-on-surface": "#FFFFFF",
        "outline": "#D4D4D4",
        "outline-variant": "#E5E5E5",
        "error": "#E63946",
        "on-error": "#FFFFFF"
      },
      borderWidth: {
        "1.5": "1.5px",
        "3": "3px"
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        sm: "0.125rem",
        md: "0.25rem",
        lg: "0.375rem",
        xl: "0.5rem",
        "2xl": "0.75rem",
        "3xl": "1rem",
        full: "9999px"
      },
      spacing: {
        "gutter-mobile": "0.75rem",
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-xl": "2.5rem",
        "gutter": "1.5rem",
        "margin": "3rem",
        "margin-mobile": "1rem",
        "space-md": "1rem",
        "space-lg": "1.5rem"
      },
      fontFamily: {
        "condensed": ["Anton", "Outfit", "sans-serif"],
        "headline-sm": ["Outfit", "sans-serif"],
        "headline-lg-mobile": ["Outfit", "sans-serif"],
        "headline-md": ["Outfit", "sans-serif"],
        "body-sm": ["Outfit", "sans-serif"],
        "display-hero-mobile": ["Outfit", "sans-serif"],
        "label-caps": ["Outfit", "sans-serif"],
        "display-hero": ["Outfit", "sans-serif"],
        "label-md": ["Outfit", "sans-serif"],
        "headline-lg": ["Outfit", "sans-serif"],
        "body-lg": ["Outfit", "sans-serif"],
        "title-lg": ["Outfit", "sans-serif"],
        "numeric-stat": ["Outfit", "sans-serif"],
        "body-md": ["Outfit", "sans-serif"]
      },
      fontSize: {
        "headline-sm": ["22px", { lineHeight: "26px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-lg-mobile": ["30px", { lineHeight: "34px", letterSpacing: "-0.02em", fontWeight: "800" }],
        "headline-md": ["28px", { lineHeight: "32px", letterSpacing: "-0.015em", fontWeight: "800" }],
        "body-sm": ["13px", { lineHeight: "18px", fontWeight: "600" }],
        "display-hero-mobile": ["38px", { lineHeight: "42px", letterSpacing: "-0.02em", fontWeight: "900" }],
        "label-caps": ["11px", { lineHeight: "14px", letterSpacing: "0.08em", fontWeight: "800" }],
        "display-hero": ["56px", { lineHeight: "60px", letterSpacing: "-0.03em", fontWeight: "900" }],
        "label-md": ["14px", { lineHeight: "18px", letterSpacing: "0.01em", fontWeight: "700" }],
        "headline-lg": ["40px", { lineHeight: "44px", letterSpacing: "-0.02em", fontWeight: "800" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "500" }],
        "title-lg": ["18px", { lineHeight: "24px", letterSpacing: "-0.005em", fontWeight: "800" }],
        "numeric-stat": ["32px", { lineHeight: "32px", letterSpacing: "-0.02em", fontWeight: "900" }],
        "body-md": ["15px", { lineHeight: "22px", fontWeight: "500" }]
      }
    }
  },
  plugins: []
};
