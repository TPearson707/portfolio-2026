import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: "var(--font-press-start-2p), sans-serif" },
        body: { value: "var(--font-geist-sans), sans-serif"},
      },
      colors: {
        // Signature NES signal red
        nesRed: {
          50: { value: "#FFE5E8" },
          100: { value: "#FFB8BF" },
          200: { value: "#FF8A96" },
          300: { value: "#FF5C6D" },
          400: { value: "#FF2E44" },
          500: { value: "#E60012" }, // the anchor red
          600: { value: "#B8000E" },
          700: { value: "#8A000B" },
          800: { value: "#5C0007" },
          900: { value: "#2E0004" },
          950: { value: "#170002" },
        },
        // Console grey → CRT black
        nesGray: {
          50: { value: "#F4F4F5" },
          100: { value: "#E4E4E7" },
          200: { value: "#C8C8CD" },
          300: { value: "#A1A1AA" },
          400: { value: "#71717A" },
          500: { value: "#52525B" },
          600: { value: "#3F3F46" },
          700: { value: "#27272A" },
          800: { value: "#1A1A1D" },
          900: { value: "#0F0F11" },
          950: { value: "#09090B" },
        },
      },
    },
    semanticTokens: {
      colors: {
        // Wires nesRed into Chakra's colorPalette system
        nesRed: {
          solid: { value: "{colors.nesRed.500}" },
          contrast: { value: "{colors.nesRed.50}" },
          fg: { value: "{colors.nesRed.400}" },
          muted: { value: "{colors.nesRed.900}" },
          subtle: { value: "{colors.nesRed.950}" },
          emphasized: { value: "{colors.nesRed.300}" },
          focusRing: { value: "{colors.nesRed.500}" },
        },
        // Page-level background + text, dark CRT by default
        bg: {
          DEFAULT: { value: "{colors.nesGray.950}" },
          panel: { value: "{colors.nesGray.900}" },
          subtle: { value: "{colors.nesGray.800}" },
        },
        fg: {
          DEFAULT: { value: "{colors.nesGray.100}" },
          muted: { value: "{colors.nesGray.400}" },
        },
        border: {
          DEFAULT: { value: "{colors.nesGray.700}" },
        },
      },
    },
  },
  globalCss: {
    "html, body": {
      bg: "bg",
      color: "fg",
    },
  },
});

export const system = createSystem(defaultConfig, config);