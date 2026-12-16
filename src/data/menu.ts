/**
 * MENU DATA — edit this file to update the menu.
 * The interface (categories, search, cards, detail window) is generated
 * automatically from these arrays: no component needs to change.
 *
 * - `price` is displayed exactly as written (currency included).
 * - `variants` lists sizes / options with their own price.
 * - `courses` describes the content of a set menu (formule).
 * - `image` is optional: items without photo get an editorial typographic card.
 * - `recommended` should only be set to true for dishes validated by the restaurant.
 */

export type Localized = { fr: string; en: string };

export type MenuCategory = {
  id: string;
  title: Localized;
  subtitle?: Localized;
  note?: Localized;
};

export type MenuVariant = { label: Localized; price: string };
export type MenuCourse = { title: Localized; items: string[] };

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  description?: Localized;
  price?: string;
  variants?: MenuVariant[];
  courses?: MenuCourse[];
  image?: string;
  recommended?: boolean;
};

const L = (fr: string, en: string): Localized => ({ fr, en });

export const menuCategories: MenuCategory[] = [
  { id: "teppanyaki", title: L("Teppanyaki", "Teppanyaki"), subtitle: L("Le spectacle du chef, sur la plaque", "The chef's show, on the iron griddle") },
  { id: "entrees", title: L("Entrées & Salades", "Starters & Salads") },
  { id: "plats", title: L("Plats", "Main Courses"), note: L("Suggestions du jour : voir l'ardoise.", "Daily specials: see the board.") },
  { id: "pizzas", title: L("Pizzas", "Pizzas"), subtitle: L("Sur place ou à emporter", "Dine in or take away"), note: L("Ingrédients supplémentaires : de 0,50€ à 2€. Pâte à pizza faite maison.", "Extra toppings: from €0.50 to €2. Homemade pizza dough.") },
  { id: "dibiterie", title: L("Dibiterie", "Dibiterie"), note: L("Viande fraîche & halal.", "Fresh & halal meat.") },
  { id: "grillades", title: L("Grillades & Sandwichs", "Grills & Sandwiches") },
  { id: "crousty", title: L("Crousty", "Crousty") },
  { id: "burgers", title: L("Burgers", "Burgers") },
  { id: "box", title: L("Les Box Mixtes", "Mixed Boxes") },
  { id: "accompagnements", title: L("Accompagnements", "Sides") },
  { id: "desserts", title: L("Desserts", "Desserts") },
  { id: "boissons", title: L("Boissons", "Drinks") },
];

export const menuItems: MenuItem[] = [
  // ——— TEPPANYAKI ———
  {
    id: "menu-teppanyaki",
    category: "teppanyaki",
    name: "Menu Teppanyaki",
    description: L(
      "Une expérience cuisinée devant vous sur la plaque teppanyaki, par personne.",
      "An experience cooked in front of you on the teppanyaki griddle, per person.",
    ),
    price: "80$",
    courses: [
      { title: L("Soupe", "Soup"), items: ["Soupe miso"] },
      { title: L("Apéritif (au choix)", "Appetiser (choice of)"), items: ["Maki roll spécialité du chef", "Edamame", "Gyoza (poulet / végétarien)"] },
    ],
    image: "/images/teppanyaki-chef.webp",
  },
  {
    id: "menu-teppanyaki-enfants",
    category: "teppanyaki",
    name: "Menu Teppanyaki pour les enfants",
    description: L("La formule teppanyaki pensée pour les plus jeunes, par personne.", "The teppanyaki set designed for younger guests, per person."),
    price: "45$",
    image: "/images/hero-flame.webp",
  },

  // ——— ENTRÉES & SALADES ———
  { id: "tomate-burrata", category: "entrees", name: "Tomate Burrata", description: L("Avec roquette, oignon nouveau, graines torréfiées, huile au basilic, crème balsamique.", "With rocket, spring onion, toasted seeds, basil oil, balsamic cream."), price: "13€" },
  { id: "carpaccio-black-angus", category: "entrees", name: "Carpaccio de Bœuf Black Angus", description: L("Avec roquette, câpres, graines torréfiées, grana padano, oignon nouveau, huile d'olive, basilic, crème balsamique, poivre.", "With rocket, capers, toasted seeds, grana padano, spring onion, olive oil, basil, balsamic cream, pepper."), price: "14€" },
  { id: "escalopes-foie-gras", category: "entrees", name: "Escalopes de Foie Gras de Canard du Sud-Ouest", description: L("Poêlées, déglacées au cidre, sur toasts, chutney de pommes maison, salade aux noix.", "Pan-seared, deglazed with cider, on toast, homemade apple chutney, walnut salad."), price: "16€" },
  { id: "salade-cesar", category: "entrees", name: "Salade César", description: L("Salade, blancs de poulet panés, tomate, œuf dur, croûtons grillés, oignon, grana padano, sauce César.", "Lettuce, breaded chicken breast, tomato, hard-boiled egg, toasted croutons, onion, grana padano, Caesar dressing."), variants: [{ label: L("Petite", "Small"), price: "12€" }, { label: L("Grande", "Large"), price: "18€" }] },
  { id: "salade-du-causse", category: "entrees", name: "Salade du Causse", description: L("Salade, Rocamadour sur toast, magret fumé, noix, vinaigrette à l'huile de noix.", "Lettuce, Rocamadour cheese on toast, smoked duck breast, walnuts, walnut-oil dressing."), variants: [{ label: L("Petite", "Small"), price: "12€" }, { label: L("Grande", "Large"), price: "18€" }] },
  { id: "salade-gourmande-quercy", category: "entrees", name: "Salade Gourmande du Quercy", description: L("Salade, gésiers d'oie, magret fumé, croûtons aillés, noix, toast de Rocamadour, escalope de foie gras de canard poêlée sur toast, chutney de pommes maison, vinaigrette à l'huile de noix.", "Lettuce, goose gizzards, smoked duck breast, garlic croutons, walnuts, Rocamadour toast, pan-seared duck foie gras on toast, homemade apple chutney, walnut-oil dressing."), price: "25€" },
  { id: "assiette-legumes", category: "entrees", name: "Assiette de Légumes", price: "10€" },
  { id: "planche-charcuterie", category: "entrees", name: "Planche de Charcuterie", price: "18€" },
  { id: "salade-verte", category: "entrees", name: "Salade Verte", price: "4€" },

  // ——— PLATS ———
  { id: "tartare-charolais", category: "plats", name: "Tartare de Bœuf Charolais", description: L("Au couteau, préparé, frites maison et salade verte.", "Hand-cut, prepared, homemade fries and green salad."), price: "21€" },
  { id: "double-carpaccio", category: "plats", name: "Double Carpaccio de Bœuf Black Angus et Frites Maison", description: L("Avec câpres, grana padano, roquette, oignon nouveau, graines torréfiées, huile d'olive, basilic, crème balsamique, poivre.", "With capers, grana padano, rocket, spring onion, toasted seeds, olive oil, basil, balsamic cream, pepper."), price: "21€" },
  { id: "confit-canard", category: "plats", name: "Confit de Cuisse de Canard du Sud-Ouest Rôti", description: L("Pommes sautées, persillade.", "Sautéed potatoes, persillade."), price: "19€" },
  { id: "magret-canard", category: "plats", name: "Magret de Canard du Sud-Ouest Entier", description: L("Sauce au choix.", "Sauce of your choice."), price: "26€" },
  { id: "filet-mignon-porc", category: "plats", name: "Filet Mignon de Porc", description: L("Déglacé à la moutarde à l'ancienne, écrasé de pomme de terre.", "Deglazed with wholegrain mustard, crushed potatoes."), price: "18€" },
  { id: "piece-du-boucher", category: "plats", name: "La Pièce du Boucher", description: L("Selon arrivage, cuite à la plancha, sauce au choix.", "Depending on availability, cooked on the plancha, sauce of your choice."), price: "Au cours du marché" },
  { id: "pates-carbonara", category: "plats", name: "Pâtes à la Carbonara", price: "15€" },
  { id: "pates-deux-magrets", category: "plats", name: "Pâtes aux Deux Magrets", description: L("Fumé et frais.", "Smoked and fresh."), price: "20€" },

  // ——— PIZZAS ———
  { id: "pizza-margarita", category: "pizzas", name: "Margarita", description: L("Sauce tomate, mozzarella, olives.", "Tomato sauce, mozzarella, olives."), price: "11€" },
  { id: "pizza-regina", category: "pizzas", name: "Regina", description: L("Sauce tomate, jambon blanc, mozzarella, olives.", "Tomato sauce, ham, mozzarella, olives."), price: "12€" },
  { id: "pizza-reine", category: "pizzas", name: "Reine", description: L("Sauce tomate, jambon blanc, champignons de Paris, mozzarella, olives.", "Tomato sauce, ham, button mushrooms, mozzarella, olives."), price: "13€" },
  { id: "pizza-napolitaine", category: "pizzas", name: "Napolitaine", description: L("Sauce tomate, anchois, câpres, oignons confits, mozzarella, olives.", "Tomato sauce, anchovies, capers, onion confit, mozzarella, olives."), price: "14€" },
  { id: "pizza-belliqueuse", category: "pizzas", name: "Belliqueuse", description: L("Sauce tomate, Rocamadour, miel, noix, mozzarella.", "Tomato sauce, Rocamadour cheese, honey, walnuts, mozzarella."), price: "15€" },
  { id: "pizza-quatre-fromages", category: "pizzas", name: "Quatre Fromages", description: L("Sauce tomate, Rocamadour, Roquefort, emmental, mozzarella, olives.", "Tomato sauce, Rocamadour, Roquefort, emmental, mozzarella, olives."), price: "15€" },
  { id: "pizza-central", category: "pizzas", name: "Central", description: L("Sauce tomate, burrata, jambon Serrano, roquette, grana padano, crème balsamique, huile d'olive, mozzarella.", "Tomato sauce, burrata, Serrano ham, rocket, grana padano, balsamic cream, olive oil, mozzarella."), price: "16€" },
  { id: "pizza-espagnole", category: "pizzas", name: "Espagnole", description: L("Sauce tomate, oignons confits, poivrons, chorizo, jambon Serrano, mozzarella, olives.", "Tomato sauce, onion confit, peppers, chorizo, Serrano ham, mozzarella, olives."), price: "15€" },
  { id: "pizza-burger", category: "pizzas", name: "Burger", description: L("Sauce tomate, viande hachée, oignons, cheddar, mozzarella, cornichons, tomate, sauce burger.", "Tomato sauce, minced beef, onions, cheddar, mozzarella, gherkins, tomato, burger sauce."), price: "15€" },
  { id: "pizza-luna", category: "pizzas", name: "Luna", description: L("Base crème, persillade, lardons, cèpes, mozzarella.", "Cream base, persillade, bacon lardons, porcini, mozzarella."), price: "15€" },
  { id: "pizza-chicken", category: "pizzas", name: "Chicken", description: L("Base crème, persillade, poulet pané, oignons confits, mozzarella, olives.", "Cream base, persillade, breaded chicken, onion confit, mozzarella, olives."), price: "14€" },

  // ——— DIBITERIE ———
  { id: "dibi", category: "dibiterie", name: "Dibi", variants: [{ label: L("500 g", "500 g"), price: "5000F" }, { label: L("1 kg", "1 kg"), price: "9000F" }], image: "/images/grill-platter.webp" },
  { id: "dibi-saff", category: "dibiterie", name: "Dibi Saff", variants: [{ label: L("1 kg", "1 kg"), price: "9000F" }] },
  { id: "dibi-poulet-entier", category: "dibiterie", name: "Dibi Poulet Entier", price: "8000F", image: "/images/grilled-chicken.webp" },
  { id: "foie-entier", category: "dibiterie", name: "Foie Entier", price: "6500F" },
  { id: "demi-foie", category: "dibiterie", name: "Demi Foie", price: "3500F" },

  // ——— GRILLADES & SANDWICHS ———
  { id: "sandwich-poulet", category: "grillades", name: "Poulet", price: "2500F" },
  { id: "sandwich-viande", category: "grillades", name: "Viande", price: "2500F" },
  { id: "sandwich-mix-viande", category: "grillades", name: "Mix Viande", price: "3000F" },
  { id: "sandwich-merguez", category: "grillades", name: "Merguez", price: "3000F" },
  { id: "box-6-poulet", category: "grillades", name: "Box de 6 Brochettes de Poulet", price: "2500F" },
  { id: "box-6-viande", category: "grillades", name: "Box de 6 Brochettes de Viande", price: "2500F" },
  { id: "box-12-poulet", category: "grillades", name: "Box de 12 Brochettes de Poulet", price: "4500F" },
  { id: "box-12-viande", category: "grillades", name: "Box de 12 Brochettes de Viande", price: "4500F" },
  { id: "box-merguez", category: "grillades", name: "Box Merguez", variants: [{ label: L("Nature", "Plain"), price: "3500F" }, { label: L("+ Frites", "+ Fries"), price: "4000F" }] },

  // ——— CROUSTY ———
  { id: "crousty-poulet-maison", category: "crousty", name: "Crousty Poulet Maison", price: "5000F" },
  { id: "crousty-poulet-frites", category: "crousty", name: "Crousty Poulet Frites", price: "5000F" },

  // ——— BURGERS ———
  { id: "burger-crousty-bao", category: "burgers", name: "Burger Crousty Pain Bao", price: "3500F" },
  { id: "cheese-burger", category: "burgers", name: "Cheese Burger", price: "3000F" },
  { id: "double-royal-cheese", category: "burgers", name: "Double Royal Cheese", price: "3900F" },
  { id: "double-burger-town", category: "burgers", name: "Double Burger Town", price: "3500F" },
  { id: "burger-town", category: "burgers", name: "Burger Town", price: "2500F" },

  // ——— BOX MIXTES ———
  { id: "box-mixte-grill", category: "box", name: "Box Mixte Grill", description: L("Frites + 3 brochettes de poulet + 3 brochettes de viande + foie + merguez.", "Fries + 3 chicken skewers + 3 beef skewers + liver + merguez."), price: "6500F", image: "/images/skewers.webp" },
  { id: "box-xl", category: "box", name: "Box XL", description: L("Frites + dibi saff + 3 brochettes de poulet + 3 brochettes de viande + lakhass.", "Fries + dibi saff + 3 chicken skewers + 3 beef skewers + lakhass."), price: "7500F", image: "/images/yakitori-rice.webp" },
  { id: "box-xxl", category: "box", name: "Box XXL", description: L("Frites + dibi saff + 3 brochettes de poulet + 2 brochettes de viande + lakhass + foie + merguez.", "Fries + dibi saff + 3 chicken skewers + 2 beef skewers + lakhass + liver + merguez."), price: "8500F" },

  // ——— ACCOMPAGNEMENTS ———
  { id: "frites", category: "accompagnements", name: "Frites", price: "1000F" },
  { id: "riz-blanc", category: "accompagnements", name: "Riz Blanc", price: "1000F" },
  { id: "panier-frites", category: "accompagnements", name: "Panier de Frites", price: "5€" },

  // ——— DESSERTS ———
  { id: "tiramisu-maison", category: "desserts", name: "Tiramisu Maison", price: "2000F" },
  { id: "riz-au-lait", category: "desserts", name: "Riz au Lait", variants: [{ label: L("Petit modèle", "Small"), price: "1000F" }, { label: L("Grand modèle", "Large"), price: "1500F" }] },
  { id: "tiramisu-verrine", category: "desserts", name: "Tiramisu en Verrine Maison" },
  { id: "profiterole", category: "desserts", name: "Profiterole", price: "8€" },
  { id: "tarte-noix", category: "desserts", name: "Tarte aux Noix Maison", price: "8€" },
  { id: "creme-brulee", category: "desserts", name: "Crème Brûlée", price: "7€" },
  { id: "salade-fruits", category: "desserts", name: "Salade de Fruits Frais", price: "8€" },
  { id: "assortiment-fromages", category: "desserts", name: "Assortiment de Fromages", description: L("Rocamadour, Cantal ou Laguiole, Roquefort.", "Rocamadour, Cantal or Laguiole, Roquefort."), price: "10€" },
  { id: "glaces", category: "desserts", name: "Glaces", description: L("Demandez la carte des glaces.", "Ask for the ice-cream list.") },

  // ——— BOISSONS ———
  { id: "sodas", category: "boissons", name: "Coca / Fanta / Sprite", price: "600F" },
  { id: "jus-naturel", category: "boissons", name: "Jus Naturel", price: "750F" },
];

export const signatureIds = ["menu-teppanyaki", "dibi-poulet-entier", "box-mixte-grill", "box-xl"];
