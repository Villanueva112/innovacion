import { continueRender, delayRender } from "remotion";

let fontsInitialized = false;

export const loadTsoolFonts = (): void => {
  if (fontsInitialized || typeof document === "undefined") return;
  fontsInitialized = true;

  const handle = delayRender("Cargando tipografías Tsool (Clash Display, Geist, Geist Mono)");
  let settled = false;
  const finish = () => {
    if (!settled) {
      settled = true;
      continueRender(handle);
    }
  };

  // Hard fallback timeout so headless offline render never hangs
  const timer = setTimeout(finish, 3000);

  const stylesheets = [
    "https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap",
    "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap",
  ];

  for (const href of stylesheets) {
    if (!document.querySelector(`link[href="${href}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready
      .then(() => {
        clearTimeout(timer);
        finish();
      })
      .catch(() => {
        clearTimeout(timer);
        finish();
      });
  } else {
    clearTimeout(timer);
    finish();
  }
};
