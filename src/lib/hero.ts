import en from "@/lib/i18n/translations/en.json";
import bathroom from "@/assets/images/hero/bathroom.webp";
import batteryStorage from "@/assets/images/hero/battery-storage.webp";
import glassPendants from "@/assets/images/hero/glass-pendants.webp";
import landscapeGarden from "@/assets/images/hero/landscape-garden.webp";
import ledFacade from "@/assets/images/hero/led-facade.webp";
import ledSetupCrew from "@/assets/images/hero/led-setup-crew.webp";
import ledStage from "@/assets/images/hero/led-stage.webp";
import livingLighting from "@/assets/images/hero/living-lighting.webp";
import solarCanopy from "@/assets/images/hero/solar-canopy.webp";
import solarRooftopHome from "@/assets/images/hero/solar-rooftop-home.webp";
import solarStreetLights from "@/assets/images/hero/solar-street-lights.webp";
import stadiumLed from "@/assets/images/hero/stadium-led.webp";

export type HeroServiceId = "green-energy" | "lighting" | "quality-home" | "led-displays";

export const WHATSAPP_URL = "https://wa.me/250799900990";

// The CMS stores the short key, not the built URL, so saved slides survive new builds.
// Order matters: three images per slide, in the order of `hero.slides` in en.json.
const BUNDLED: Record<string, string> = {
  "solar-canopy": solarCanopy.src,
  "solar-rooftop-home": solarRooftopHome.src,
  "battery-storage": batteryStorage.src,
  "led-facade": ledFacade.src,
  "solar-street-lights": solarStreetLights.src,
  "landscape-garden": landscapeGarden.src,
  "living-lighting": livingLighting.src,
  "glass-pendants": glassPendants.src,
  bathroom: bathroom.src,
  "led-stage": ledStage.src,
  "stadium-led": stadiumLed.src,
  "led-setup-crew": ledSetupCrew.src,
};

export const resolveHeroSrc = (src: string) => BUNDLED[src] ?? src;

/** Slide order, matching `hero.slides` in the translation files. */
export const HERO_SERVICES = en.hero.slides.map((slide) => ({
  id: slide.id as HeroServiceId,
  label: slide.tab.name,
}));

const BUNDLED_KEYS = Object.keys(BUNDLED);

export const DEFAULT_HERO_IMAGES = en.hero.slides.flatMap((slide, slideIndex) =>
  slide.images.map((image, imageIndex) => ({
    service: slide.id as HeroServiceId,
    src: BUNDLED_KEYS[slideIndex * 3 + imageIndex],
    title: image.caption,
    short: image.short,
  })),
);
