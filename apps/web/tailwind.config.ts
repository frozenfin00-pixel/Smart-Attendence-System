import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0a0a0a", // Deep Black
                paper: "#111111", // Slightly lighter for cards
                primary: "#00f3ff", // Neon Cyan
                secondary: "#ff00aa", // Neon Magenta
                accent: "#7000ff", // Deep Purple
                success: "#00ff9d",
                warning: "#ffea00",
                error: "#ff0055",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "cyber-grid": "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
            },
            boxShadow: {
                "neon-cyan": "0 0 10px #00f3ff, 0 0 20px rgba(0, 243, 255, 0.4)",
                "neon-magenta": "0 0 10px #ff00aa, 0 0 20px rgba(255, 0, 170, 0.4)",
                glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'scan': 'scan 2s linear infinite',
            },
            keyframes: {
                scan: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100%)' },
                }
            }
        },
    },
    plugins: [],
};
export default config;
