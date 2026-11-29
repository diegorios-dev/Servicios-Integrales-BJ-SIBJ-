export interface SiteConfig {
  name: string;
  shortName: string;
  telephoneDisplay: string;
  telephoneRaw: string;
  whatsappNumber: string;
  email: string;
  city: string;
  region: string;
  addressCountry: string;
  basePath: string;
  serviceCatalog: string[];
  url: string;
  /** Contenedor de Google Tag Manager (GTM-XXXXXXX). Vacío = desactivado. */
  googleTagManagerId: string;
  /** ID de Google Analytics 4 directo, sin GTM (G-XXXXXXXXXX). Vacío = desactivado. */
  googleAnalyticsId: string;
  openingHours: {
    days: string[];
    opens: string;
    closes: string;
    label: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Servicios Integrales BJ",
  shortName: "SIBJ",
  telephoneDisplay: "+54 9 299 506-4187",
  telephoneRaw: "+5492995064187",
  whatsappNumber: "5492995064187",
  email: "sibj.obras@gmail.com",
  city: "Neuquén",
  region: "Neuquén",
  addressCountry: "AR",
  basePath: "",
  serviceCatalog: [
    "Mantenimiento Edilicio",
    "Obras y Trabajos Civiles",
    "Climatización y Refrigeración",
    "Electricidad y Tableros",
  ],
  url: "https://servicios-integrales-sibj.vercel.app",
  googleTagManagerId: "GTM-M4LJR6C6",
  googleAnalyticsId: "G-149PS0CTKE",
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
    label: "",
  },
};

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function url(path: string): string {
  const [pathPart, hashPart] = path.split('#', 2);
  const normalizedPath = pathPart.replace(/^\/+/, '').replace(/\/+$/, '');
  const baseUrl = `${siteConfig.basePath.replace(/\/+$/, '')}/`;
  const isFile = /(^|\/)[^/]+\.[^/]+$/.test(normalizedPath);
  const route = normalizedPath && !isFile ? `${normalizedPath}/` : normalizedPath;
  const hash = hashPart === undefined ? '' : `#${hashPart}`;

  return `${baseUrl}${route}${hash}`;
}