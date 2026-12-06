## V0.44.12
- Nouvelle icône STRIDE Démo : les deux avatars manga recadrés et « DÉMO » sous STRIDE.
- Devise « Un pas de plus, à chaque séance. » affichée sur l’accueil. Aucun changement de données ou de logique de séance.

## V0.44.11
- Inventaire : suppression de la coche et graisse de texte identique dans les deux états pour éviter le déplacement des boutons. Couleurs du profil conservées.

## V0.44.10
- Sélections de poids, résistances et dimensions : fond plein aux couleurs du profil, texte contrasté et coche visible. Correction de la priorité CSS des thèmes. Aucun changement de données.

## V0.44.9
- Première sélection de Maison : ouverture de l’inventaire lors de la création du profil, de la confirmation ou du changement de lieu, sans étape pour les clubs.
- Inventaire vide accepté, report possible sans bloquer la séance, modification ultérieure et inventaires existants conservés.
- Vérification syntaxique et six tests de décision ; interface iPhone à valider.

## V0.44.8
- Ajout, modification, suppression de matériel personnalisé, par profil local uniquement.
- Association facultative avec un type connu et charges disponibles ; prise en compte dans les exercices compatibles et le filtrage des vidéos.
- Les types inconnus restent enregistrés sans prescription automatique.

## V0.44.7
- Inventaire Maison stocké dans le profil local et inclus dans ses sauvegardes. Aucun partage avec Supabase ni avec les autres profils.
- Migration de l’inventaire historique pour un appareil à profil unique ; récupération explicite si plusieurs profils.
- Filtrage défensif des anciennes entrées Maison dans la file de synchronisation.

## V0.44.6
- Inventaire Maison : 44 équipements, 5 catégories, charges/résistances/dimensions sélectionnables et valeurs libres.
- Conservation de l’inventaire existant ; choix rapide des charges en séance et extension des exercices classiques compatibles.
- Tous les nouveaux équipements n’ont pas encore de mouvements associés. Test iPhone à effectuer.

## V0.44.5
- Recherche YouTube centralisée via Supabase, clé secrète côté serveur.
- Cache partagé et plafond de 100 recherches quotidiennes, protection contre les rafales.
- Suppression du réglage de clé sur les appareils ; bouton Actualiser les suggestions.
- Appel réel YouTube à vérifier sur appareil connecté.

## V0.44.3 — Découverte YouTube et jeunes sportifs

- Séances classiques adaptées aux jeunes sportifs dès 10 ans, sans validation parentale systématique, catalogue initial enrichi et rotation renforcée.
- Priorité aux créateurs francophones connus et aux disciplines déjà pratiquées.
- Recherche ciblée YouTube et recherche API facultative (clé locale restreinte à configurer), avec repli catalogue en cas d'échec.
- Filtrage conservateur des nouvelles références juniors, sans objectifs corporels ni effort extrême ; métadonnées publiques, vidéos non visionnées intégralement.
- Syntaxe JS et 10 cas du filtre vidéo vérifiés ; lecture iPhone et API réelle à tester.

## 0.42.5
- Bibliothèque : 94/94 exercices statiques associés à des références visuelles (93 directes, cardio composite), contre 35/94 auparavant. Vignettes et panneaux complémentaires pour les circuits, crédit et licence lorsque renseignés.
- Intégration dans la démo à la demande de l'utilisateur. Couverture statique et syntaxe contrôlées ; chargement réel, précision de tous les visuels, droits des sources externes et rendu Safari/iPhone encore à vérifier. Pas de modification des profils, des salles, du moteur ni de Supabase.
- VERSION, version affichée et cache PWA harmonisés.

## 0.40.1
- Accueil : photo de profil affichée dans un bouton circulaire de taille fixe, centrée et recadrée sans déformation ; débordement masqué. Aucun changement de la photo enregistrée ni de l’écran de profils. Syntaxe et règles CSS vérifiées dans le code ; rendu Safari/iPhone à vérifier.

## 0.40.0
- Accueil : lancement direct de la séance, sans questionnaire sommeil obligatoire ni confirmation des simples adaptations du coach. Le bilan sommeil/récupération reste accessible volontairement dans Santé ; les restrictions médicales et la confirmation initiale par profil restent actives.
- Une mauvaise récupération autodéclarée réduit la dose sans exclure systématiquement tous les muscles récemment sollicités. Les alertes justifiées restent bloquantes. En cas de renforcement réellement indisponible, motif explicite et proposition de récupération douce si compatible ; cette activité est journalisée sans valider la séance du programme.
- Parcours : frise des semaines et séances terminées, partielles, annulées, en cours et à venir ; liens vers le journal ; en séance, aperçu des exercices et retour à l’exercice actuel. Plus de second bouton de démarrage. Navigation des semaines du programme améliorée et détails historiques issus du journal.
- Contrôles : 84 assertions du moteur, 142 848 configurations, 13 assertions du journal ; 10 contrôles supplémentaires de lancement/navigation simulés et contrôle de non-validation du programme par une récupération complémentaire. Aucun test visuel ou tactile Safari/iPhone réalisé.

## 0.39.2
- Journal : distinction entre exercices terminés (vert), partiels (orange), non réalisés/annulés (rouge) et anciennes données non vérifiables (gris). Affichage de la durée réelle et prévue, des séries réellement validées et prescrites, des motifs, des substitutions et des exercices retirés ou non atteints. Conservation des durées de cardio interrompues et du plan initial. Les anciennes séances sont interprétées à partir des données disponibles, sans inventer les motifs manquants.
- Tests : 13 assertions ciblées reproductibles via `node demo2/tests/journal-regression.cjs` ; banc du coach : 77 assertions et 142 848 configurations, sans régression sur le premier correctif. Aucun essai visuel Safari/iPhone effectué.

## 0.39.1
- Confirmation initiale de l’état avant reprise mémorisée dans chaque profil après acceptation explicite. Plus de confirmation répétitive à chaque séance ; modification possible dans Objectifs. Annulation sans changement, suspension médicale et contrôles de récupération conservés.
- Tests : 5 assertions sur la confirmation (première acceptation, répétition, suspension, état déjà renseigné, annulation) ; 77 assertions et 142 848 configurations du banc existant exécutées sans régression. Test iPhone non exécuté.

## 0.39.0
- Bilan quotidien facultatif du sommeil, de la qualité du sommeil, du stress, de l’énergie et des courbatures ; modulation conservatrice de la prescription ; suspension en présence de symptômes inhabituels, sans diagnostic.
- Date d’épreuve facultative : charge de salle allégée à l’approche et après l’épreuve, pas de séance prescrite le jour de l’épreuve. Il ne s’agit pas d’un plan technique ou d’une garantie de préparation à une compétition.
- Historique comparé sur plusieurs cycles et jours distincts : progression conditionnée à deux séances comparables, détection prudente de stagnation et de fatigue, bilan des exercices et de la tolérance. Pas d’estimation de force maximale. Progression cardio par activité sur huit semaines glissantes.
- Priorités musculaires non cumulatives en cas de doublons ; conservation du split prioritaire en présence d’un objectif d’endurance secondaire ; prise en compte de toute séance fatigante des 48 dernières heures.
- Suggestions de langage naturel par règles locales quand WebGPU ou le modèle sont indisponibles ; abstention en cas de négation, ambiguïté ou mention médicale. Validation des objectifs requise.
- Import local facultatif des durées de sommeil récentes depuis export.xml Apple Santé, fichier limité à 30 Mo, fusion des chevauchements par source, choix de la source la plus complète par nuit, aucune transmission du fichier, données manuelles préservées. Pas de connexion HealthKit native ni synchronisation Zepp directe.
- Reprise et validation de séries bloquées si restrictions modifiées ou matériel incompatible ; historique conservé.
- Tests reproductibles : `node demo2/tests/coach-regression.cjs`. 77 assertions ciblées ; 80 640 cas généraux (77 556 acceptés, 3 084 bloqués), 62 208 cas récupération/épreuve (37 440 acceptés, 24 768 bloqués). Syntaxe JavaScript vérifiée ; tests synthétiques du moteur, pas de validation navigateur iPhone, du modèle WebGPU réel ni d'efficacité physiologique.
- Références : ACSM 2026 PMID 41843416 ; périodisation PMID 35044672 ; sommeil et sport PMID 33144349 ; suivi subjectif de récupération BJSM 50:281 ; affûtage endurance PMID 37163550 ; entraînement concurrent PMID 34757594. Les valeurs d’allègement, fenêtres de récupération, seuils et règles de progression sont des heuristiques conservatrices de STRIDE, non des seuils cliniques validés.
- Limites avant diffusion officielle : validation terrain des profils, test Safari/PWA et import sur iPhone, évaluation du modèle IA sur textes français réels, synchronisation native des capteurs et préparation technique propre à chaque sport.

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
