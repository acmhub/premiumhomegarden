import type { Config } from "tailwindcss";

const config: Config = {
	content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
	theme: {
		// The design changes layout at 640, 1000 and 1230px; each range starts one pixel above.
		screens: {
			sm: "641px",
			lg: "1001px",
			nav: "1231px",
		},
		extend: {
			colors: {
				navy: {
					DEFAULT: "#282B3D",
					light: "#2E3142",
					hover: "#41465F",
				},
				ink: "#23263A",
				gold: {
					DEFAULT: "#C6AC8B",
					light: "#D8C1A2",
					hover: "#DAC5A8",
					dark: "#7D6546",
				},
				mist: "#F0F0F1",
				body: "#555969",
				danger: "#A3312A",
			},
			// Without Tailwind's own line heights: text keeps the 1.5 set on the body.
			fontSize: {
				sm: "14px",
				base: "16px",
				lg: "18px",
				xl: "20px",
				"2xl": "24px",
				"3xl": "30px",
			},
			fontFamily: {
				display: ["var(--font-cinzel)", "serif"],
				sans: ["var(--font-alegreya-sans)", "sans-serif"],
				quote: ["var(--font-alegreya)", "serif"],
			},
			transitionTimingFunction: {
				glide: "cubic-bezier(0.22, 0.7, 0.2, 1)",
			},
		},
	},
	plugins: [],
};
export default config;
