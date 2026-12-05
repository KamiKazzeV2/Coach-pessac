# STRIDE — contrôle des médias avant publication

Base: 0.42.4, commit 3d88bfda2ccd7f3f660e97f2fffce3fabb5ea07b.
Branche de travail uniquement; ne pas fusionner/publier en l'état.

Catalogue fixe: 94 exercices, hors vidéos dynamiques.
Avant: 34 références directes + cardio composite (35/94).
Après: 64 références directes + cardio composite (65/94, 69,1 %).
Il manque 29 références directes; l'exercice cardio composite a encore besoin d'une vignette adaptée dans les listes.
Ces chiffres comptent les associations de références, pas les images intégralement validées.
30 nouvelles références ont été rapprochées des métadonnées et chemins du dépôt yuhonas/free-exercise-db, révision f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5.
4 nouvelles photos inspectées visuellement: incline, highrow, cablepress, ergrow. Elles montrent bien les mouvements, mais leur style/cadrage reste à harmoniser. Le dépôt source annonce Unlicense/public domain; les droits des photographies et sources commerciales existantes doivent être confirmés avant publication publique.

## Références manquantes
- [ ] cablefly
- [ ] lowrow
- [ ] pullover
- [ ] assistpull
- [ ] overheadtri
- [ ] assistdip
- [ ] belt
- [ ] bird
- [ ] cableezcurl
- [ ] cableone
- [ ] kbdead
- [ ] stepup
- [ ] sandbaglift
- [ ] ergski
- [ ] ergair
- [ ] wallpress
- [ ] mobilityAnkle
- [ ] strideWarm
- [ ] strideCoord
- [ ] strideBalance
- [ ] strideCool
- [ ] strideDance
- [ ] strideHinge
- [ ] strideMarch
- [ ] strideBox
- [ ] strideCircuit
- [ ] strideAgility
- [ ] strideCorePlay
- [ ] strideWallPush

## Critères bloquants de publication
- [ ] 94/94 fiches statiques avec visuel spécifique, disponible et contrôlé visuellement (pas de schéma générique, pas d'image inadaptée).
- [ ] Vérifier les références existantes et nouvelles, y compris les droits d'utilisation et la cohérence du cadrage sur mobile.
- [ ] Traiter les vignettes dans les listes, les alternatives cardio et les vidéos dynamiques avec lien YouTube vérifié, sans supprimer les protections juniors.
- [ ] Vérifier tous les écrans de consultation et de séance, iPhone/PWA, cache et réseau.
- [ ] Tester le moteur et la non-régression des profils/salles/historique.
- [ ] Incrémenter la version, mettre à jour le journal, fusionner seulement après validation intégrale, puis vérifier le déploiement GitHub Pages.

Ne pas modifier Supabase pour ce chantier: les médias sont associés au catalogue côté application.
