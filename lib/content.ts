export const site = {
  name: "Café Barón",
  instagram: "cafebaronvalparaiso",
  instagramUrl: "https://instagram.com/cafebaronvalparaiso",
  phone: "+56 9 1234 5678",
  address: "Av. Diego Portales 449, Cerro Barón, Valparaíso, Chile",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Av.%20Diego%20Portales%20449%2C%20Cerro%20Bar%C3%B3n%2C%20Valpara%C3%ADso&t=&z=15&ie=UTF8&iwloc=&output=embed",
};

export const hours = {
  weekday: { open: "8:30", close: "20:00", openMin: 510, closeMin: 1200 },
  weekend: { open: "9:30", close: "19:00", openMin: 570, closeMin: 1140 },
};

export const highlights = [
  {
    icon: "coffee" as const,
    title: "Café de especialidad",
    text: "Granos seleccionados y métodos filtrados. Extracción cuidada, taza a taza.",
  },
  {
    icon: "ice" as const,
    title: "Heladería artesanal",
    text: "Helados hechos en casa, con ingredientes reales y sabores de temporada.",
  },
  {
    icon: "view" as const,
    title: "Vista panorámica",
    text: "Una terraza con la mejor postal de la bahía para hacer una pausa.",
  },
];

export const experiences = [
  {
    image: "/images/gallery-3.webp",
    title: "Desayunos",
    text: "Parte tu día con vista a la bahía: brunch, tostadas y café recién hecho.",
    cta: "Ver desayunos",
  },
  {
    image: "/images/gallery-4.webp",
    title: "Once de cumpleaños",
    text: "Celebra en grupo con una promoción especial para grupos de 3 o más.",
    cta: "Reservar once",
  },
  {
    image: "/images/experience-3.webp",
    title: "Espacio para trabajar",
    text: "Wifi, enchufes y buena luz natural. Quédate las horas que necesites.",
    cta: "Conocer más",
  },
];

export const reviews = [
  {
    stars: 5,
    text: "La vista es increíble y se nota que el café es de especialidad. Me quedé toda la tarde trabajando.",
    name: "Camila R.",
  },
  {
    stars: 4,
    text: "El waffle con helado artesanal es imperdible. Lugar tranquilo y con mucha luz.",
    name: "Diego M.",
  },
  {
    stars: 5,
    text: "Perfecto para el once. Atención cálida y la terraza con vista a la bahía es un lujo.",
    name: "Fernanda S.",
  },
];

export const ratingSummary = {
  score: "4,2",
  count: 164,
};
