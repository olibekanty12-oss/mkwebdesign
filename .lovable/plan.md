## Plan de corrections

### 1. Synchronisation des boutons AudioPlayer

**Probleme**: Quand on joue un nouvel audio, l'ancien s'arrete mais son bouton reste en mode "Pause".

**Solution**: Ajouter un listener sur l'evenement `pause` de l'element audio pour synchroniser l'etat du bouton. Quand un autre AudioPlayer force le `pause()` via `querySelectorAll('audio')`, le listener mettra automatiquement `isPlaying` a `false`.

**Fichier**: `src/components/studio/AudioPlayer.tsx`

- Ajouter `audio.addEventListener('pause', handlePause)` dans le `useEffect`, ou `handlePause` met `setIsPlaying(false)`
- Ajouter `audio.addEventListener('play', handlePlay)` pour mettre `setIsPlaying(true)`
- Cela garantit que l'etat du bouton suit toujours l'etat reel de l'audio

### 2. Cadre orange des realisations -- Ajuster aux cartes agrandies

**Probleme**: Le cadre orange utilise les dimensions de base des cartes (`w-[244px]`), mais les cartes centrees ont `scale-105`, donc elles sont plus grandes que le cadre.

**Solution**: Appliquer le meme facteur d'echelle au cadre orange. Les cartes font `w-[240px] sm:w-[280px] md:w-[340px]` avec `scale-105` quand centrees, soit environ `252px / 294px / 357px`. On ajustera les dimensions du cadre pour correspondre a ces tailles agrandies, et s'assurer que la hauteur correspond aussi.

**Fichier**: `src/components/studio/Examples.tsx` ligne 573

- Changer les dimensions du cadre pour matcher `scale-105` des cartes: `w-[252px] sm:w-[294px] md:w-[357px]`
- Ajuster la hauteur pour couvrir toute la carte (utiliser `inset-y-0` sans les offsets `top-2 bottom-8`)

### 3. Boutons de navigation du carrousel -- Style actif noir

**Probleme**: Les boutons prev/next n'ont pas d'indicateur visuel de direction active.

**Solution**: Ajouter des dots de navigation en dessous du carrousel, avec le dot actif en noir et les autres en gris clair. Le dot actif correspond a l'index courant dans `examplesData`.

**Fichier**: `src/components/studio/Examples.tsx`

- Ajouter une rangee de dots sous le carrousel
- Chaque dot correspond a un index dans `examplesData`
- Le dot actif (`currentIndex % examplesData.length`) est noir (`bg-slate-900 dark:bg-white`), les autres sont gris (`bg-slate-300`)
- Clic sur un dot navigue vers cette carte

### 4. Email direct -- Ouvrir le client mail avec texte pre-rempli

**Probleme**: Le lien email s'ouvre juste avec `mailto:` sans sujet ni corps pre-rempli.

**Solution**: Modifier le `href` du lien email pour inclure un sujet et un corps de message pre-remplis, traduits selon la langue active.

**Fichier**: `src/components/studio/Contact.tsx` ligne 49

- Changer `href: "mailto:mkdesign365x@gmail.com"` en `href: \`mailto:[mkdesign365x@gmail.com](mailto:mkdesign365x@gmail.com)?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
- Textes pre-remplis traduits: FR ("Demande de projet - MK Design"), EN ("Project Request - MK Design"), ES ("Solicitud de proyecto - MK Design")

**Fichier**: `src/translations.ts` (si necessaire pour les textes)

### Fichiers modifies

- `src/components/studio/AudioPlayer.tsx`
- `src/components/studio/Examples.tsx`
- `src/components/studio/Contact.tsx`

&nbsp;

Aussi, j'ai remarqué que le site ne s'adapte pas au mode sombre ou clair de l'appareil sur lequel il est ouvert (normalement, lorsque l'appareil est en mode sombre, alors le site s'affiche par défaut en mode sombre, même logique pour le mode clair. corrige tout ça 