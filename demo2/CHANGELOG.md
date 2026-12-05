## 0.38.0
- Phases du cycle (adaptation, consolidation, progression selon les résultats, bilan), jusqu’à 12 semaines en réglage manuel. Progression des séries conditionnée à deux séances bien tolérées, progression cardio propre à l’activité et au cycle.
- Préparation physique orientée course, vélo/VTT, raquette, sports collectifs : choix explicite de la discipline en cas de plusieurs sports ; exercices adaptés au catalogue ; fréquence sportive extérieure et journal local (date, durée, effort) pris en compte pour moduler la récupération. Le journal externe ne valide pas de séance STRIDE.
- Déclaration préalable de l’état avant reprise, suspension si avis médical requis, y compris reprise de séance ; exclusions de mouvements supplémentaires. Pas de diagnostic ou de prescription de rééducation.
- IA locale : sortie JSON stricte, objectifs reconnus et dédupliqués, rejet des réponses non structurées ; validation humaine toujours requise. Gestion de négations simples dans le ressenti.
- Contrôles sur code candidat : syntaxe JavaScript, 113 400 configurations synthétiques (87 660 acceptées, 25 740 refusées), 31 assertions ciblées (historique, phases, progression cardio, restrictions, sports externes, objectifs). Banc sans navigateur ; ni efficacité physiologique, ni fonctionnement WebGPU/Safari iPhone validés. Les règles de récupération et progression sont des heuristiques conservatrices propres à STRIDE, non des seuils cliniques.
- Contrôle supplémentaire sur le code relu à son commit : 80 640 configurations multi-objectifs, toutes positions de semaine, historique, restrictions, sports externes et équipements (77 664 acceptées, 2 976 refusées) ; 32 assertions ciblées. Script reproductible : `node demo2/tests/coach-regression.cjs`.
- Références : ACSM 2026 doi:10.1249/MSS.0000000000003897 ; périodisation PMID 35044672 ; endurance combinée PMID 34757594 ; cyclisme PMID 40632222 ; course PMID 38165636 ; padel PMID 37337550 ; dépistage avant activité doi:10.1249/FIT.0000000000000202.

## 0.37.1
- Audit du coach : volume indirect estimé, récupération 48 h, progression prudente, restrictions manuelles, exclusion des mouvements douloureux, refus des séances vides, chronomètre et validation des séances partielles, prévention du double comptage, aperçu des prescriptions, cardio orienté course/vélo, corrections de synchronisation.
- Contrôles sur code enregistré : 107 520 cas synthétiques (73 020 acceptés, 34 500 refusés), 21 assertions ciblées, 12 assertions de cycle de séance simulé, syntaxe JavaScript. Pas de validation clinique ni de test Safari iPhone.

## 0.37.0
- Moteur de coaching fondé sur les objectifs pondérés, répartition hebdomadaire, doses par exercice, budget de durée, volume glissant, récupération et équivalences biomécaniques. Analyse locale multi-objectifs. 21 504 cas synthétiques contrôlés (catalogue complet, historique vide).
- Références : ACSM 2026 doi:10.1249/MSS.0000000000003897 ; split/full body doi:10.1519/JSC.0000000000004774 ; IUSCA doi:10.47206/ijsc.v1i1.81 ; entraînement concurrent doi:10.1007/s40279-021-01587-7. Seuils conservateurs propres à STRIDE, non validés cliniquement.

## 0.36.1
- Répartition hebdomadaire selon les objectifs principaux et complémentaires, séances haut/bas ciblées et intitulés explicites.

## 0.36.0
- Thèmes par profil, personnages manga Émeraude et Améthyste, progression rectangulaire et animation après séance complète.

## 0.35.13
- Accueil : carte programme plus graphique et compacte.

## 0.35.12
- Accueil : accès au programme explicite, semaine et prochaine séance.

## 0.35.11
- Journal compact regroupé par programme et date, sections dépliables.

## 0.35.10
- Journal : nom et numéro du programme, numéro de séance dans le cycle.

## 0.35.9
- Indices personnels par catégorie, détail accessible depuis les statistiques.

## 0.35.8
- Protection globale contre le zoom double tap, champs à 16px minimum.

## 0.35.7
- Navigation ancrée en bas du viewport ; contenu défilant indépendant.

## 0.35.6
- Onglet technique actif mis en évidence.

## 0.35.5
- Santé : Mes graphiques remplace Mes courbes.

## 0.35.4
- Menu configuration dédié, sauvegarde indépendante de Santé.

## 0.35.3
- Navigation directe vers statistiques et santé ; sauvegarde dans le menu principal.

## 0.35.2
- Historique : statuts terminé, partiel, annulé ; conservation des séances sans validation.

## 0.35.1
- Mode sombre permanent, contraste modéré adapté à la salle.

## 0.35.0
- Stride : navigation et écrans principaux reconstruits, parcours guidé, console basse.

## 0.34.0
- Refonte Studio : accueil inédit, progression hebdomadaire, commandes +/- et identité orange.

## 0.33.3
- Onglet Séance accessible sans entraînement actif : aperçu, durée et démarrage.

## 0.33.2
- Préférence facultative de fréquence dans les objectifs, recommandation distincte du coach.

## 0.33.1
- Fréquence 1 à 7, répartition musculaire et récupération active.

## 0.33.0
- Objectifs guidés après création du profil, programme automatique avant accueil.

# Démo 2
- Base 0.32.1, identité Performance bleu nuit et cyan, commandes accessibles au pouce, stockage personnel indépendant.
