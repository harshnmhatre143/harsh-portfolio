import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: { colors: { ink: "#0c1024", ember: "#ff7a3d", azure: "#4da3ff" } } },
} satisfies Config;
