// Contenu centralisé du site : modifier ici les textes, contacts et photos.
// Les photos se trouvent dans public/images/<categorie>/... (voir README).

export const img = (path) => `${import.meta.env.BASE_URL}images/${path}`

export const CONTACT = {
  brand: 'MC PAYSAGES',
  tagline: 'Esprit Vert',
  subtitle: "Entreprise d'espaces verts",
  slogan:
    'Donnez vie aux espaces extérieurs, en harmonie avec la nature, pour un monde plus vert.',
  phoneDisplay: '07.66.84.49.26',
  phoneHref: 'tel:+33766844926',
  email: 'MCPaysagepro@outlook.fr',
  emailHref: 'mailto:MCPaysagepro@outlook.fr',
}

// Clé Web3Forms (gratuite) : les demandes de devis arrivent directement par email.
// La créer sur https://web3forms.com avec l'adresse MCPaysagepro@outlook.fr, puis la coller ici.
// Laisser vide : le formulaire ouvre alors la messagerie du visiteur (mode de secours).
export const WEB3FORMS_KEY = 'e0ddad6e-e650-41a7-83f4-cf3c8da96eab'

export const NAV = [
  { label: 'Savoir-faire', href: '#services' },
  { label: 'Avant / Après', href: '#avant-apres' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Méthode', href: '#methode' },
  { label: 'Contact', href: '#contact' },
]

export const MARQUEE = [
  'Tonte',
  'Taille de haies',
  'Élagage',
  'Terrasses & Massifs',
  'Clôtures & Brise-vue',
  'Nettoyage Haute Pression',
  'Devis Gratuit',
]

export const HERO = {
  image: img('hero/terrasse-dalle-palmiers.webp'),
  imageAlt:
    'Jardin aménagé par MC Paysages : terrasse en dalles claires, massif paillé de palmiers et clôture occultante anthracite',
  inset: img('amenagement/pergola-vegetale-salon.webp'),
  insetAlt: 'Pergola végétale et coin salon de jardin entouré de bardage bois',
}

// Grille bento : "size" pilote la place de la carte dans la grille
export const SERVICES = [
  {
    id: 'amenagement',
    size: 'xl',
    icon: 'Fence',
    kicker: 'Aménagement & Occultation',
    title: 'Des extérieurs qui se vivent, à l’abri des regards',
    text: 'Terrasses bois ou dalles, occultants de clôture, brise-vue, massifs paillés, pergolas et espaces détente : on dessine un lieu de vie fini, net et durable.',
    tags: ['Terrasses bois & dalles', 'Occultants & brise-vue', 'Massifs paillés', 'Pergolas'],
    image: img('amenagement/terrasse-bois-pergola-spa.webp'),
    alt: 'Terrasse en bois sous pergola avec spa, guirlande lumineuse et plantes en pot',
  },
  {
    id: 'entretien',
    size: 'wide',
    icon: 'Sprout',
    kicker: 'Entretien & Création de jardins',
    title: 'Une pelouse nette, un jardin qui respire',
    text: 'Tonte régulière ou ponctuelle, implantation végétale et remise en forme de vos espaces verts.',
    tags: ['Tonte de pelouse', 'Implantation végétale'],
    image: img('entretien/tonte-grand-jardin.webp'),
    alt: 'Grande pelouse fraîchement tondue avec arbres et allée',
  },
  {
    id: 'haies',
    size: 'tall',
    icon: 'Scissors',
    kicker: 'Taille & Élagage',
    title: 'Haies hautes et basses taillées au cordeau',
    text: 'Lauriers, thuyas, haies de clôture : des lignes droites et des volumes réguliers, même en hauteur.',
    tags: ['Haies hautes', 'Haies basses', 'Élagage'],
    image: img('haies/haute-cour-pavee.webp'),
    alt: 'Haute haie de thuyas taillée droite au bord d’une cour',
  },
  {
    id: 'nettoyage',
    size: 'tall',
    icon: 'Droplets',
    kicker: 'Nettoyage Haute Pression',
    title: 'La pierre retrouve sa couleur d’origine',
    text: 'Dalles, terrasses, escaliers, murets et allées décapés en profondeur. Entretien des abris de jardin.',
    tags: ['Dalles & terrasses', 'Escaliers', 'Murets & allées'],
    image: img('nettoyage/marches-detail.webp'),
    alt: 'Marches d’escalier extérieur nettoyées au nettoyeur haute pression',
  },
  {
    id: 'detente',
    size: 'wide',
    icon: 'Sofa',
    kicker: 'Pergolas & Espaces détente',
    title: 'Un coin d’ombre pour les beaux jours',
    text: 'Pergola végétale, bardage bois, coffre de rangement : votre salon d’extérieur prend forme.',
    tags: ['Pergola végétale', 'Bardage bois'],
    image: img('amenagement/coin-repas-bardage.webp'),
    alt: 'Coin repas sur terrasse en dalles entouré de bardage bois sous une pergola végétale',
  },
]

export const BEFORE_AFTER = [
  {
    id: 'escalier',
    label: 'Escalier d’entrée',
    caption: 'Escalier et dalle d’entrée : mousses, traces noires et salissures décapées.',
    before: img('avant-apres/escalier-avant.webp'),
    after: img('avant-apres/escalier-apres.webp'),
    ratio: '620 / 985',
  },
  {
    id: 'muret',
    label: 'Muret & trottoir',
    caption: 'Muret de façade : les coulures noires disparaissent, le parement clair revient.',
    before: img('avant-apres/muret-avant.webp'),
    after: img('avant-apres/muret-apres.webp'),
    ratio: '620 / 1140',
  },
]

export const GALLERY_FILTERS = [
  { id: 'all', label: 'Tout voir' },
  { id: 'amenagement', label: 'Aménagement & Terrasses' },
  { id: 'haies', label: 'Taille de Haies' },
  { id: 'nettoyage', label: 'Nettoyage Haute Pression' },
  { id: 'entretien', label: 'Entretien & Tonte' },
]

// orientation "landscape" = la vignette occupe deux colonnes
export const GALLERY = [
  { cat: 'amenagement', src: img('amenagement/terrasse-bois-pergola-spa.webp'), title: 'Terrasse bois, pergola & spa', orientation: 'landscape' },
  { cat: 'haies', src: img('haies/laurier-entree.webp'), title: 'Haie de laurier en entrée de propriété' },
  { cat: 'nettoyage', src: img('nettoyage/escalier-entree.webp'), title: 'Escalier d’entrée après nettoyage' },
  { cat: 'entretien', src: img('entretien/tonte-grand-jardin.webp'), title: 'Tonte d’un grand jardin arboré' },
  { cat: 'haies', src: img('haies/thuyas-jardin.webp'), title: 'Alignement de thuyas côté jardin' },
  { cat: 'amenagement', src: img('amenagement/terrasse-dalle-palmiers.webp'), title: 'Terrasse dalles, massif de palmiers & clôture', orientation: 'landscape' },
  { cat: 'nettoyage', src: img('nettoyage/escalier-pierre.webp'), title: 'Descente d’escalier en pierre décapée' },
  { cat: 'haies', src: img('haies/chantier-echafaudage.webp'), title: 'Taille de haie haute sur échafaudage' },
  { cat: 'entretien', src: img('entretien/tonte-allee-maison.webp'), title: 'Pelouse et allée le long de la maison' },
  { cat: 'amenagement', src: img('amenagement/pergola-vegetale-salon.webp'), title: 'Pergola végétale & salon de jardin', orientation: 'landscape' },
  { cat: 'haies', src: img('haies/portail-allee.webp'), title: 'Haie taillée le long du portail' },
  { cat: 'nettoyage', src: img('nettoyage/karcher-allee-cour.webp'), title: 'Allée de cour en cours de nettoyage' },
  { cat: 'haies', src: img('haies/facade-rue.webp'), title: 'Haies côté rue, volumes réguliers' },
  { cat: 'entretien', src: img('entretien/tonte-gazon-arbustes.webp'), title: 'Gazon tondu et arbustes dégagés' },
  { cat: 'amenagement', src: img('amenagement/pergola-coffre-bois.webp'), title: 'Coffre bois et terrasse sous pergola', orientation: 'landscape' },
  { cat: 'haies', src: img('haies/haute-cour-pavee.webp'), title: 'Haie haute au cordeau, cour pavée' },
  { cat: 'nettoyage', src: img('nettoyage/marches-detail.webp'), title: 'Marches nettoyées, détail' },
  { cat: 'haies', src: img('haies/portail-vert.webp'), title: 'Haie et portail vert sur trottoir' },
  { cat: 'amenagement', src: img('amenagement/coin-repas-bardage.webp'), title: 'Coin repas et bardage bois', orientation: 'landscape' },
]

export const STEPS = [
  {
    n: '01',
    icon: 'MessagesSquare',
    title: 'Visite & Écoute',
    text: 'On se déplace chez vous pour voir le terrain, comprendre vos envies, vos contraintes et votre budget. Pas de solution toute faite : chaque extérieur a son caractère.',
    points: ['Rendez-vous sur place', 'Conseils sur les végétaux et les matériaux'],
  },
  {
    n: '02',
    icon: 'ClipboardCheck',
    title: 'Devis Gratuit & Sur-mesure',
    text: 'Vous recevez un devis clair et détaillé, sans engagement. Chaque poste est expliqué pour que vous sachiez exactement ce qui sera fait.',
    points: ['Devis gratuit et sans engagement', 'Particuliers et professionnels'],
  },
  {
    n: '03',
    icon: 'Sparkles',
    title: 'Réalisation soignée & Évacuation des déchets',
    text: 'Le chantier est mené avec précision, puis on nettoie derrière nous. Les déchets verts sont évacués : vous profitez d’un extérieur propre dès notre départ.',
    points: ['Finitions soignées', 'Déchets verts évacués'],
  },
]

export const NEEDS = [
  { id: 'tonte', label: 'Tonte / Taille', hint: 'Pelouse, haies, élagage', icon: 'Scissors' },
  { id: 'amenagement', label: 'Clôture / Aménagement', hint: 'Brise-vue, terrasse, massifs', icon: 'Fence' },
  { id: 'nettoyage', label: 'Nettoyage Haute Pression', hint: 'Dalles, escaliers, murets', icon: 'Droplets' },
  { id: 'autre', label: 'Autre', hint: 'Parlez-nous de votre projet', icon: 'Leaf' },
]

export const SURFACES = ['Moins de 100 m²', '100 à 300 m²', '300 à 1 000 m²', 'Plus de 1 000 m²', 'Je ne sais pas']
