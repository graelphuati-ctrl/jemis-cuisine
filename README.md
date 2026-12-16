# Jemi's Cuisine — site web

Site vitrine premium (Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide).
Une seule page éditoriale, bilingue : français sur `/`, anglais sur `/en`.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # version de production
```

Export 100 % statique (pour un hébergeur sans Node) : `STATIC_EXPORT=1 npm run build` → dossier `out/`.

## Mise en ligne (recommandé : Vercel)

1. Pousser ce dossier sur GitHub, puis l'importer sur vercel.com (détection Next.js automatique).
2. Définir la variable `NEXT_PUBLIC_SITE_URL` (ex. `https://www.jemiscuisine.com`) : elle alimente canonical, sitemap, Open Graph et Schema.org.

## Où modifier quoi

| Contenu | Fichier |
|---|---|
| Adresse, téléphones, WhatsApp, e-mail, Instagram, horaires, GPS, note Tripadvisor, créneaux de réservation | `src/config/restaurant.ts` |
| Menu (catégories, plats, prix, formats, photos, compositions) | `src/data/menu.ts` |
| Plats signatures | `signatureIds` dans `src/data/menu.ts` |
| Galerie | `src/data/gallery.ts` (+ fichiers dans `public/images/`) |
| Textes FR / EN | `src/i18n/dictionaries.ts` |
| Vidéo d'accueil | `public/video/hero.mp4`, `hero.webm`, `hero-poster.webp` |
| Logo (monogramme vectorisé) | `src/components/ui/Monogram.tsx`, `public/brand/monogram-gold.svg` |

Horaires et coordonnées GPS sont à `null` : dès qu'ils sont renseignés, ils apparaissent dans la section Contact et dans les données Schema.org.

## Réservation

Le formulaire valide les champs puis prépare une demande envoyée sur WhatsApp (+243 991 622 222) ou par e-mail, avec un message prérempli.
Aucune confirmation automatique n'est affichée : c'est le restaurant qui confirme.
Pour brancher plus tard une base de données et un tableau de bord : implémenter un `ReservationChannel` (voir `src/lib/reservation/types.ts`) qui envoie la demande à une route API.

## Structure

```
src/
  app/            layouts FR/EN (route groups), sitemap, robots, 404, icône
  config/         informations du restaurant (source unique)
  data/           menu, galerie
  i18n/           dictionnaires FR/EN + contexte
  lib/            WhatsApp, réservation (validation, message, canaux), intro
  components/
    layout/       navigation, intro, pied de page, boutons flottants
    sections/     Hero, Story, Signature, Menu, Experience, Gallery, Reservation, Reviews, Contact
    menu/         fenêtre de détail d'un plat
    ui/           logo, révélations, bouton magnétique, curseur, icônes
    seo/          JSON-LD Restaurant
```

## Accessibilité et performance

Animations basées sur transform/opacity, `prefers-reduced-motion` respecté (intro, parallaxe, vidéo et curseur désactivés),
curseur personnalisé uniquement sur souris, navigation clavier, focus visible, fenêtres fermables avec Échap.
