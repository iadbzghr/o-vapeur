export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://o-vapeur.vercel.app";

export const business = {
  name: "O Vapeur",
  city: "Casablanca, Maroc",
  tagline: "Votre spécialiste vape à Casablanca.",
  phoneDisplay: "+212 6 31 74 06 42",
  phoneTel: "tel:+212631740642",
  whatsapp: "https://wa.me/212631740642",
  glovo: "https://glovoapp.com/fr/ma/casablanca/stores/o-vapeur-cas",
  maps: "https://www.google.com/maps/place/Ovapeur/@33.5724275,-7.6200185,17z",
  mapsEmbed:
    "https://www.google.com/maps?q=Ovapeur+Casablanca&ll=33.5724275,-7.6200185&z=16&output=embed",
} as const;

export const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "Produits", href: "#produits" },
  { label: "Livraison", href: "#livraison" },
  { label: "Contact", href: "#contact" },
] as const;
