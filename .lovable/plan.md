

## Plan de modifications

### 1. Section "System Overview" (About) -- Reduire la hauteur verticale
- Reduire la hauteur de l'image: `h-[300px] sm:h-[400px] lg:h-[500px]` → `h-[200px] sm:h-[250px] lg:h-[300px]`
- Reduire le padding de la section: `py-16 md:py-20` → `py-10 md:py-14`
- Reduire l'espacement vertical du bloc "Le pouvoir du digital": padding `p-6` → `p-4`, texte plus compact, `mb-6` → `mb-3`
- Reduire `space-y-8 md:space-y-10` → `space-y-5 md:space-y-6`
- Reduire les tailles de texte du titre et descriptions

### 2. Responsivite du titre "Architectes du Futur Digital"
- Changer le titre h2 de `text-2xl sm:text-4xl md:text-5xl` → `text-xl sm:text-3xl md:text-4xl lg:text-5xl` avec `break-words` pour eviter le debordement

### 3. Section "Nos realisations" (Examples) -- Cadre orange
- Le cadre orange (ligne 573) utilise une taille fixe qui ne correspond pas exactement aux cartes. Modifier pour que le `border` soit plus epais (`border-[4px]` → `border-[5px]`) et ajuster les dimensions pour coller aux cartes exactement: utiliser les memes dimensions que les cartes (`w-[240px] sm:w-[280px] md:w-[340px]`) et ajouter la bonne hauteur correspondant a l'aspect ratio des cartes

### 4. Section "Connect with us" (Contact) -- Reduire la hauteur
- Reduire `py-16 md:py-20` → `py-10 md:py-14`
- Reduire `space-y-10 md:space-y-12` → `space-y-6 md:space-y-8`
- Reduire les paddings du formulaire: `pt-6 sm:pt-10 pb-6 sm:pb-8` → `pt-4 sm:pt-6 pb-4 sm:pb-6`
- Reduire textarea rows de 4 → 3
- Reduire les paddings des boutons et inputs

### 5. Pack cards -- Design labyrinthe en fond
- Ajouter un SVG/CSS pattern de labyrinthe en fond des cartes de packs dans `ServiceCard`. Un pattern CSS geometrique subtil en arriere-plan (utilisant `background-image` avec un pattern de lignes/grille style circuit/labyrinthe en opacite faible)

### 6. Prix → "Sur devis"
- Dans `src/constants.ts`, remplacer tous les prix (`50 000 FCFA`, `250 000 FCFA`, `450 000 FCFA`, `À partir de 100 000 FCFA`, etc.) par "Sur devis" (FR), "On Quote" (EN), "Bajo Cotizacion" (ES) pour toutes les langues

### 7. Paiement -- Ajouter Visa/Stripe avant Mobile Money
- Dans les features des packs qui mentionnent les paiements, reordonner pour lister d'abord les paiements bancaires: "Paiements: Visa, Stripe, Wave, Orange Money, MTN" (au lieu de "Paiements: Wave, Orange Money, MTN"). Appliquer dans les 3 langues

### 8. Traductions -- Maintenir la coherence i18n
- Tous les nouveaux textes (ex: "Sur devis") seront traduits dans les 3 langues
- Les modifications de features de paiement seront appliquees dans FR, EN et ES

### 9. Navigation et responsivite
- Ameliorer la fluidite du scroll smooth existant
- S'assurer que les breakpoints responsive fonctionnent bien avec les nouvelles tailles reduites

### Fichiers modifies
- `src/components/studio/About.tsx` (hauteurs, tailles, responsivite titre)
- `src/components/studio/Contact.tsx` (reduire hauteur verticale)
- `src/components/studio/Examples.tsx` (cadre orange ajuste)
- `src/components/studio/Services.tsx` (pattern labyrinthe dans les cartes)
- `src/constants.ts` (prix → "Sur devis", paiements reordonnes)

