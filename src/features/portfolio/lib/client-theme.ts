import {
  Anton,
  IBM_Plex_Mono,
  Inter,
  Kaushan_Script,
  Montserrat,
  Oswald,
  Playfair_Display,
  Poppins,
} from "next/font/google";
import { cn, slugify } from "@/lib/utils";

// preload: false — these are only used on the home page's client cards, so they
// must not compete with the fonts the rest of the site needs up front.
const anton = Anton({ weight: "400", subsets: ["latin"], preload: false });
const plexMono = IBM_Plex_Mono({
  weight: "500",
  subsets: ["latin"],
  preload: false,
});
const poppins = Poppins({
  weight: ["500", "700"],
  subsets: ["latin"],
  preload: false,
});
const playfair = Playfair_Display({ subsets: ["latin"], preload: false });
const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  preload: false,
});
const oswald = Oswald({ subsets: ["latin"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], preload: false });
const inter = Inter({ subsets: ["latin"], preload: false });

// Neue Montreal, self-hosted by this site (@font-face "Body" in the globals).
const NEUE_MONTREAL = "[font-family:Body,sans-serif]";

export interface ClientTheme {
  /** Caption headline: font, size, case, and solid color. */
  title: string;
  /** Optional gradient stops painted across the headline, letter by letter. */
  titleColors?: string[];
  /** Caption line under the headline. */
  category: string;
  /** View button: font, shape, fill, and text color. */
  button: string;
  /** Fill that sweeps over the View button on hover (its text turns white). */
  buttonHover: string;
  /** Progress bar + carousel dot. */
  accent: string;
}

const TITLE = "leading-none text-3xl sm:text-5xl";
const CATEGORY = "text-xs sm:text-sm";

const DEFAULT_THEME: ClientTheme = {
  title: cn(TITLE, "font-pp-acma font-bold uppercase tracking-wide text-dark"),
  category: cn(
    CATEGORY,
    "font-pp-acma uppercase tracking-[0.25em] text-secondary",
  ),
  button: "bg-purple-400 p-4",
  buttonHover: "purple",
  accent: "#c084fc",
};

// Taken from each client's own site (fonts, brand colors, button shape). Small
// text uses a darker shade of the brand color where needed to read on white.
const CLIENT_THEMES: Record<string, ClientTheme> = {
  kakesco: {
    title: cn(TITLE, anton.className, "uppercase text-[#25231f]"),
    category: cn(
      CATEGORY,
      plexMono.className,
      "uppercase tracking-[0.2em] text-[#913d2d]",
    ),
    button: cn(
      plexMono.className,
      "rounded-none border-[#25231f] bg-[#e8dfc9] px-6 py-3 text-sm uppercase tracking-widest text-[#25231f]",
    ),
    buttonHover: "#913d2d",
    accent: "#913d2d",
  },
  "evolve-media-ai": {
    title: cn(TITLE, NEUE_MONTREAL, "tracking-tight"),
    titleColors: ["#00b4ff", "#0ea5e9", "#a78bfa"],
    category: cn(CATEGORY, NEUE_MONTREAL, "tracking-wide text-[#0369a1]"),
    button: cn(
      NEUE_MONTREAL,
      "rounded-xl border-transparent bg-gradient-to-br from-[#00b4ff] to-[#0ea5e9] px-6 py-3 text-white",
    ),
    buttonHover: "#0a0f1a",
    accent: "#00b4ff",
  },
  "lemon-kelly": {
    title: cn(
      TITLE,
      poppins.className,
      "font-bold tracking-tight text-[#0c0a09]",
    ),
    category: cn(
      CATEGORY,
      poppins.className,
      "font-medium uppercase tracking-wider text-[#8a5f14]",
    ),
    button: cn(
      poppins.className,
      "rounded-none border-transparent bg-[#0c0a09] px-6 py-3 text-sm font-medium uppercase tracking-wider text-white",
    ),
    buttonHover: "#8a5f14",
    accent: "#dda23c",
  },
  "roux-ui": {
    title: cn(TITLE, "font-sans font-bold uppercase"),
    titleColors: ["#ff6900", "#fb2c36"],
    category: cn(CATEGORY, "font-sans font-semibold text-[#c2410c]"),
    button:
      "rounded-full border-transparent bg-gradient-to-r from-[#ff6900] to-[#fb2c36] px-6 py-3 font-sans font-semibold text-white",
    buttonHover: "#9a3412",
    accent: "#ff6900",
  },
  mardimix: {
    title: cn(TITLE, playfair.className, "font-bold tracking-tight"),
    titleColors: ["#7b2fbe", "#14935a", "#d4a017"],
    category: cn(CATEGORY, "font-sans font-medium text-[#7b2fbe]"),
    button:
      "rounded-lg border-transparent bg-[#7b2fbe] px-6 py-3 font-sans font-medium text-white",
    buttonHover: "#14935a",
    accent: "#7b2fbe",
  },
  vouzot: {
    // Taller line box: the script's strokes overshoot a leading-none mask.
    title: cn(TITLE, kaushan.className, "leading-[1.3]"),
    titleColors: ["#f97316", "#db2777"],
    category: cn(
      CATEGORY,
      oswald.className,
      "uppercase tracking-widest text-[#c2410c]",
    ),
    button: cn(
      oswald.className,
      "rounded-full border-transparent bg-gradient-to-r from-[#f97316] to-[#db2777] px-7 py-3 uppercase tracking-wide text-white",
    ),
    buttonHover: "#6b21a8",
    accent: "#f97316",
  },
  "hydroterra-technologies": {
    // Long name in a wide face, so it steps up later to stay on one line.
    title: cn(
      TITLE,
      montserrat.className,
      "text-lg font-extrabold uppercase tracking-tight text-[#1a4fa0] sm:text-3xl lg:text-5xl",
    ),
    category: cn(
      CATEGORY,
      inter.className,
      "font-semibold uppercase tracking-[0.2em] text-[#1a4fa0]",
    ),
    button: cn(
      inter.className,
      "rounded-md border-transparent bg-[#ffc62a] px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-[#1a4fa0]",
    ),
    buttonHover: "#1a4fa0",
    accent: "#ffc62a",
  },
};

/** The client's own look for its home page card (site default when unknown). */
export const getClientTheme = (title: string): ClientTheme =>
  CLIENT_THEMES[slugify(title)] ?? DEFAULT_THEME;
