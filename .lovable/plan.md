

## Plan de corrections

### 1. Menu mobile -- Reduire la taille des textes
**Fichier**: `src/components/studio/Header.tsx` (ligne 173)
- Changer `text-2xl` en `text-base` pour les liens de navigation mobile
- Reduire le `gap-6` en `gap-4` pour que plus de sections soient visibles sur petit ecran

### 2. Labyrinthes des cartes -- Scintillement au survol du curseur
**Fichier**: `src/components/studio/Services.tsx` (ligne 124-127)
- Ajouter un effet de glow orange dynamique qui suit la position du curseur sur les cartes (deja disponible via `useTilt` qui track `glow.x` et `glow.y`)
- Ajouter un `radial-gradient` overlay positionne sur `glow.x/glow.y` qui illumine le motif labyrinthe en orange au passage du curseur
- Augmenter le `fill-opacity` du SVG pattern au hover via une classe CSS ou un style inline dynamique

### 3. Section Contact -- Reorganisation mobile
**Fichier**: `src/components/studio/Contact.tsx`
- Reorganiser les 4 contacts en grille 2x2 sur mobile: Email Direct + WhatsApp Pro cote a cote, Studio + Hours cote a cote en dessous
- Changer `grid gap-6` en `grid grid-cols-2 gap-3` sur mobile (`grid-cols-1 sm:grid-cols-2`)
- Le formulaire reste en dessous des contacts sur mobile (deja `order-1 lg:order-2`)
- Inverser l'ordre: contacts d'abord, formulaire ensuite sur mobile

### 4. WhatsApp Pro -- Message traduit selon la langue
**Fichier**: `src/components/studio/Contact.tsx` (ligne 50)
- Le lien WhatsApp Pro n'a pas de message pre-rempli traduit. Ajouter `?text=` avec un message traduit FR/EN/ES comme pour les autres liens WhatsApp du site

### 5. Formulaire -- Corrections des champs
**Fichier**: `src/components/studio/Contact.tsx`
- **Labels**: Le champ "Prenom" utilise `t.contact.form.name.split(' ')[0]` -- corriger pour afficher "Prenom" complet et "Nom" separement au lieu de splitter une chaine
- **Floating labels qui s'entremelent**: Le `FloatingInput` utilise `peer-placeholder-shown:top-5` qui fait redescendre le label quand le champ perd le focus. Ajouter une condition: si le champ a une valeur (`peer-[:not(:placeholder-shown)]`), garder le label en haut (`top-2`) meme sans focus
- **Soumission vers WhatsApp**: Changer `handleSendEmail` pour ouvrir WhatsApp au lieu d'un mailto: construire un message formate avec les donnees du formulaire et rediriger vers `https://wa.me/${COMPANY_PHONE}?text=...`

### 6. Footer -- Remplacer icones reseaux sociaux
**Fichier**: `src/components/studio/Footer.tsx`
- Supprimer LinkedIn et Twitter/X
- Garder Instagram et Facebook avec tooltip "Pas encore disponible" au hover (pas de lien)
- Ajouter TikTok avec le lien `https://www.tiktok.com/@mk.web.design?_r=1&_t=ZS-94ny3kPunxg` qui ouvre dans un nouvel onglet
- Pour l'icone TikTok: utiliser un SVG inline car lucide-react n'a pas d'icone TikTok

### 7. Traductions
**Fichier**: `src/translations.ts`
- Ajouter des cles separees pour "Prenom" et "Nom" (au lieu d'un seul `form.name`)
- Ajouter les textes WhatsApp pre-remplis pour le formulaire de contact

### Fichiers modifies
- `src/components/studio/Header.tsx`
- `src/components/studio/Services.tsx`
- `src/components/studio/Contact.tsx`
- `src/components/studio/Footer.tsx`
- `src/translations.ts`

