/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "#333333",
        input: "#333333",
        ring: "#DC2626",
        background: "#000000",
        foreground: "#FFFFFF",
        primary: {
          DEFAULT: "#DC2626",
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: "#111111",
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "#DC2626",
          foreground: "#000000",
        },
        muted: {
          DEFAULT: "#111111",
          foreground: "#9CA3AF",
        },
        accent: {
          DEFAULT: "#DC2626",
          foreground: "#000000",
        },
        popover: {
          DEFAULT: "#111111",
          foreground: "#FFFFFF",
        },
        card: {
          DEFAULT: "#111111",
          foreground: "#FFFFFF",
        },
        brand: {
          black: "#000000",
          charcoal: "#111111",
          crimson: "#DC2626",
          crimsonDark: "#B91C1C",
          white: "#FFFFFF",
          offwhite: "#D1D5DB",
          gray: "#333333",
          grayLight: "#6B7280",
        },
      },
      fontFamily: {
        heading: ['Anton', 'Oswald', 'Impact', 'sans-serif'],
        body: ['Inter', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        xl: "0px",
        lg: "0px",
        md: "0px",
        sm: "0px",
        xs: "0px",
        none: "0px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "marquee": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "marquee": "marquee 20s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
