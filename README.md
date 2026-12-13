# MC PAYSAGES · Esprit Vert, site vitrine

Site one-page React + Vite, Tailwind CSS v4, Framer Motion et lucide-react.

## Lancer le site

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans dist/
npm run preview    # tester la version de production
```

Le dossier `dist/` peut être déposé tel quel chez n'importe quel hébergeur (Netlify, Vercel, OVH, o2switch...).
Le site utilise des chemins relatifs, il fonctionne aussi dans un sous-dossier.

## Modifier le contenu

Tous les textes, le téléphone, l'email, les services, la galerie et les étapes sont dans **`src/data/site.js`**.

## Photos

Les photos sont dans `public/images/` :

| Dossier | Utilisation |
| --- | --- |
| `hero/` | Grand visuel d'accueil |
| `amenagement/` `entretien/` `haies/` `nettoyage/` | Cartes Savoir-faire et galerie |
| `avant-apres/` | Comparateur (une paire `xxx-avant.webp` / `xxx-apres.webp` par chantier) |
| `identite/` | Logo (extrait du flyer) |

Pour ajouter une photo : la déposer dans le bon dossier, puis ajouter une ligne dans `GALLERY` (ou `BEFORE_AFTER`) de `src/data/site.js`.
Si une image est absente, un panneau vert élégant s'affiche à sa place (pas d'icône cassée).
Conseil : exporter en `.webp`, 1400 px maximum sur le grand côté.

## Formulaire de devis

Les demandes sont envoyées directement par email à MCPaysagepro@outlook.fr grâce à Web3Forms (gratuit).

1. Aller sur https://web3forms.com, saisir MCPaysagepro@outlook.fr et cliquer sur « Create Access Key ».
2. Copier la clé reçue par email dans `WEB3FORMS_KEY` de `src/data/site.js`.
3. Envoyer la modification : le site se met à jour tout seul.

Sans clé, le formulaire ouvre la messagerie du visiteur avec un email pré-rempli (mode de secours).
En cas d'échec d'envoi, le visiteur voit un message avec le téléphone et un lien email.

## Structure

```
src/
  App.jsx                  assemblage des sections
  data/site.js             contenus
  components/
    Navbar.jsx  Hero.jsx  Marquee.jsx  Services.jsx (grille bento)
    BeforeAfter.jsx (slider avant/après)  Gallery.jsx (filtres + lightbox)
    Process.jsx (timeline)  Contact.jsx  Footer.jsx  MobileBar.jsx
    SmartImage.jsx (chargement + repli)  MagneticButton.jsx  Logo.jsx
```

Les animations respectent le réglage système « réduire les animations » (prefers-reduced-motion).
