// Démonstration non officielle. Prix indicatifs, à confirmer avec l'établissement.
export const BUSINESS = {
  "slug": "chez-tonton-jeff-mauges",
  "storageKey": "chez-tonton-jeff-mauges_cart_v1",
  "name": "Chez Tonton Jeff",
  "shortName": "Chez Tonton Jeff",
  "neighborhood": "Beaupréau-en-Mauges, France",
  "tagline": "Food truck : burgers et pizzas maison dans les Mauges.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Chez Tonton Jeff",
  "address": "Beaupréau-en-Mauges",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chez%20Tonton%20Jeff%20Beaupr%C3%A9au-en-Mauges",
  "hoursText": "Horaires à confirmer",
  "openLabel": "Démo",
  "closedLabel": "Démo",
  "ratingLabel": "Voir sur Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "À emporter"
    },
    {
      "id": "mesa",
      "label": "Sur place"
    }
  ],
  "payments": [
    "Carte bancaire",
    "Espèces"
  ],
  "paymentSummary": "Carte bancaire et espèces (à confirmer)",
  "highlights": [
    "Burgers à composer",
    "Pizzas maison",
    "Commande directe sur WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "burgers",
    "label": "Burgers"
  },
  "secondaryCta": {
    "categoryId": "pizzas",
    "label": "Pizzas"
  },
  "searchPlaceholder": "Chercher dans la carte...",
  "footerSubtext": "Proposition de carte en ligne, pas encore activée.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Un seul lien",
      "title": "La carte s’ouvre sur le téléphone",
      "desc": "Aucune application : le client ouvre le lien ou scanne le QR code et voit photos et prix.",
      "tip": "Fonctionne depuis Google Maps, Instagram et WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Suggestions",
      "title": "Une boisson proposée avant l’envoi",
      "desc": "En relisant sa commande, le client ajoute une boisson d’un geste.",
      "tip": "Moins d’allers-retours."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Commande sur WhatsApp",
      "title": "Tout arrive bien organisé",
      "desc": "Articles, quantités, retrait et paiement dans un seul message."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sans commission",
      "title": "Les commandes sont à vous",
      "desc": "Chez Tonton Jeff reçoit les commandes en direct, sans commission.",
      "tip": "Essayez de composer une commande."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "burgers",
    "name": "Burgers",
    "subtitle": "Pain maison"
  },
  {
    "id": "pizzas",
    "name": "Pizzas",
    "subtitle": "Maison"
  },
  {
    "id": "boissons",
    "name": "Boissons",
    "subtitle": "Pour accompagner"
  }
]

export const FEATURED_IDS = [
  "burger-frites",
  "reine",
  "chevre",
  "forestiere"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "eau"
]

export const ITEMS = [
  {
    "id": "burger-frites",
    "category": "burgers",
    "name": "Burger avec frites",
    "price": 14.0,
    "image": "/images/burger-frites.webp",
    "desc": "Steak de boucher, salade, tomate, oignon rouge. Fromage et sauce à préciser en remarque.",
    "options": [],
    "tag": "Fait maison"
  },
  {
    "id": "burger",
    "category": "burgers",
    "name": "Burger sans frites",
    "price": 12.0,
    "image": "/images/burger.webp",
    "desc": "Même composition. Fromage et sauce à préciser en remarque.",
    "options": []
  },
  {
    "id": "reine",
    "category": "pizzas",
    "name": "La Reine",
    "price": 13.5,
    "image": "/images/reine.webp",
    "desc": "Origan, mozzarella, champignons, jambon blanc.",
    "options": []
  },
  {
    "id": "chevre",
    "category": "pizzas",
    "name": "La Petite Sœur",
    "price": 14.0,
    "image": "/images/chevre.webp",
    "desc": "Origan, mozzarella, tomates fraîches, chèvre, jambon sec.",
    "options": []
  },
  {
    "id": "forestiere",
    "category": "pizzas",
    "name": "La Forestière",
    "price": 14.5,
    "image": "/images/forestiere.webp",
    "desc": "Mozzarella, oignons rouges, champignons, poulet et un fromage au choix.",
    "options": []
  },
  {
    "id": "cola",
    "category": "boissons",
    "name": "Soda cola",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Bien frais.",
    "options": []
  },
  {
    "id": "eau",
    "category": "boissons",
    "name": "Eau",
    "price": 1.2,
    "image": "/images/eau.webp",
    "desc": "Bouteille fraîche.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
