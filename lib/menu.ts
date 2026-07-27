export type MenuItem = {
  name: string;
  price: string;
  desc?: string;
};

export type MenuCategory = {
  cat: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    cat: "Cafetería",
    items: [
      { name: "Ristretto", price: "$2.500" },
      { name: "Espresso", price: "$2.500" },
      { name: "Espresso doble", price: "$2.900" },
      { name: "Espresso Macchiato", price: "$2.900" },
      { name: "Americano", price: "$2.700" },
      { name: "Cortado", price: "$3.200" },
      { name: "Capuccino", price: "$3.200" },
      { name: "Flat White", price: "$3.600" },
      { name: "Latte", price: "$3.600" },
      { name: "Mocaccino", price: "$3.900" },
      { name: "Affogato / helado a elección", price: "$4.500" },
      { name: "Café helado", price: "$5.800" },
      { name: "V60 · filtrado", price: "$4.500" },
      { name: "Chemex · filtrado", price: "$5.500" },
      { name: "Iced Latte", price: "$4.200" },
      { name: "Iced Latte Vainilla", price: "$4.800" },
      { name: "Iced Americano", price: "$3.200" },
      { name: "Smoothie berries", price: "$4.200" },
      { name: "Smoothie tropical", price: "$4.200" },
      {
        name: "Adicionales",
        price: "desde $500",
        desc: "Leche de soya $1.000 · Shot extra $1.000 · Extra helado $2.000 · Sabores (vainilla, caramelo, avellana, amaretto) $500",
      },
    ],
  },
  {
    cat: "Desayunos",
    items: [
      { name: "Promo Café Barón", price: "$5.800", desc: "Café + 2 medialunas o blondie." },
      { name: "Opción 1", price: "$7.000", desc: "Café o té + sándwich miga jamón queso + muffin o blondie." },
      { name: "Opción 2", price: "$8.500", desc: "Café o té + paila de huevos + 2 tostadas + muffin o blondie." },
      { name: "Opción 3", price: "$8.500", desc: "Café o té + 2 tostadas con palta y queso + muffin o blondie." },
      {
        name: "Para compartir",
        price: "$15.800",
        desc: "2 cafés o té + paila de huevos + tostadas + sándwich de miga + 2 medialunas.",
      },
      { name: "Paila de huevos revueltos", price: "$4.500" },
      { name: "Paila de huevos con jamón", price: "$4.800" },
      { name: "Vaso de jugo", price: "$1.000" },
      { name: "Palta", price: "$2.000" },
    ],
  },
  {
    cat: "Brunch & Onces",
    items: [
      {
        name: "Brunch",
        price: "$15.900",
        desc: "Bebida caliente + jugo naranja 200ml + sándwich (croissant o ciabatta) o tostón con palta y huevos + dulce o trozo de torta.",
      },
      {
        name: "Once para 1",
        price: "$10.990",
        desc: "Té o café + sándwich miga jamón queso + trozo de torta casera.",
      },
      {
        name: "Once para 2",
        price: "$19.990",
        desc: "Tetera o 2 cafés + 2 sándwich miga jamón queso + 2 trozos de torta casera o cheesecake.",
      },
    ],
  },
  {
    cat: "Almuerzos & Sándwiches",
    items: [
      {
        name: "Menú del día",
        price: "$8.300",
        desc: "Entrada + plato de fondo + vaso de jugo + café o té + pan. (12:00 a 15:30)",
      },
      { name: "Postre helado (extra)", price: "$2.500" },
      { name: "Miga · Jamón queso", price: "$4.200" },
      { name: "Miga · Ave mayo", price: "$4.200" },
      { name: "Miga · Ave palta", price: "$4.500" },
      { name: "Ciabatta · Carne mechada y queso", price: "$6.500" },
      { name: "Ciabatta · Salmón ahumado", price: "$6.500", desc: "Queso crema, berro y ciboulette." },
      { name: "Ciabatta · Pollo", price: "$6.500", desc: "Lechuga, tomate, mayonesa y queso." },
      { name: "Ciabatta · Pesto", price: "$6.000", desc: "Queso, lechuga y tomate." },
      { name: "Ciabatta · Pollo teriyaki", price: "$6.800", desc: "Queso crema, ciboulette, palta y berros." },
      { name: "Croissant · Jamón queso", price: "$4.400" },
      { name: "Croissant · Jamón serrano y queso", price: "$5.200" },
      { name: "Croissant · Salmón ahumado", price: "$5.800", desc: "Queso crema, rúcula y pepino." },
      { name: "Croissant plain", price: "$2.800", desc: "Sin relleno." },
      {
        name: "Pita vegetariano",
        price: "$5.800",
        desc: "Lechuga, hummus, palta, tomate cherry y almendra laminada.",
      },
    ],
  },
  {
    cat: "Ensaladas",
    items: [
      { name: "Ensalada de pollo", price: "$6.000" },
      { name: "Ensalada de camarón", price: "$6.500" },
      { name: "Ensalada de salmón ahumado", price: "$6.500" },
      { name: "Ensalada de jamón serrano", price: "$6.500" },
    ],
  },
  {
    cat: "Heladería",
    items: [
      {
        name: "Helado 1 sabor",
        price: "$3.630",
        desc: "Cocada, chocolate, cheesecake maracuyá, lúcuma, manjar, snickers, vainilla, avellana, menta chips, berries, alfajor chileno · sin azúcar: Nutella.",
      },
      { name: "Helado 2 sabores", price: "$4.730" },
      { name: "Waffle belga tradicional", price: "$2.800" },
      { name: "Waffle belga con helado", price: "$5.700" },
      { name: "Affogato", price: "$4.500" },
      { name: "Volcán de chocolate con helado", price: "$5.700" },
    ],
  },
  {
    cat: "Dulces",
    items: [
      { name: "Medialuna tradicional", price: "$1.990" },
      { name: "Medialuna rellena con manjar", price: "$2.200" },
      { name: "Blondie", price: "$2.800" },
      { name: "Azucarado", price: "$2.800" },
      { name: "Cinnamon roll", price: "$2.800" },
      { name: "Brownie", price: "$2.800" },
      { name: "Muffin", price: "$2.200" },
      { name: "Pie de manzana", price: "$4.600" },
      { name: "Praline profiterol", price: "$4.600" },
      { name: "Pie de limón", price: "$3.800" },
      { name: "Cheesecake", price: "$4.200" },
      { name: "Tortas caseras", price: "$4.900" },
      { name: "Tiramisú", price: "$4.600" },
    ],
  },
  {
    cat: "Té & Bebidas",
    items: [
      { name: "Chocolate caliente", price: "$3.900" },
      { name: "Chai Latte", price: "$3.900" },
      { name: "Matcha Latte", price: "$3.900" },
      { name: "Té (negro / Earl Grey)", price: "$2.500" },
      { name: "Infusión Enfusión · infusor 300ml", price: "$2.500" },
      { name: "Tetera 700 ml", price: "$4.200" },
      { name: "Recarga tetera 700 ml", price: "$2.800" },
      { name: "Pulpa de fruta", price: "$4.400" },
      { name: "Limonada tradicional", price: "$3.800" },
      { name: "Limonada menta jengibre", price: "$4.200" },
      { name: "Jugo de naranja recién exprimido", price: "$4.600" },
      { name: "Bebida / agua mineral", price: "$2.000" },
    ],
  },
];
