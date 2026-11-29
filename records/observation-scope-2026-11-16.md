# Périmètre d’observation du GCR, 16 novembre 2026

## Statut de cette version publique minimisée

Ce compte rendu historique est présenté dans une version publique minimisée le
28 novembre 2026, à partir de la projection éditoriale préparée le 23 novembre.
Les chemins de poste, informations sur un pilote commercial, identifiants de
production et détails d’exploitation ont été retirés. Les conclusions et les
résultats historiques ci-dessous restent conservés. Cette minimisation du fichier
courant ne retire pas les versions antérieures de l’historique ou des copies
externes. Le traitement éventuel de cet historique relève d’une décision séparée.

## Conclusions méthodologiques conservées

Le résolveur de contexte et son adaptateur MCP observent des échanges et des
identités d’artefacts servis. Ils n’appellent pas de modèle et n’observent pas
l’inférence d’un consommateur. Le harnais fournisseur séparé conserve ses
requêtes, réponses, usages, motifs de fin et identités techniques déclarées.
Leur concordance ne certifie ni les poids internes du modèle ni un routage caché.

Le présent dépôt contient des contrats, des vérificateurs, des exemples et un
harnais facultatif. Il ne constitue pas le code du service hébergé, son corpus
commercial ou une infrastructure de signature de production. Les statistiques
mensuelles d’observation appartiennent à une autre chaîne de mesure.

La vérification technique porte sur l’intégrité d’un instantané et son rattachement
à une référence de confiance choisie séparément. L’autorité d’une source sur ses
propres déclarations n’établit pas leur vérité générale. La permission de consommer
un contexte relève d’une politique locale ; elle ne constitue pas une permission
d’exécuter une action externe.

## Deux familles de preuves

L’[observation conservée du 19 octobre](../evidence/instance-2026-10-19.json)
porte sur des échanges HTTP/MCP et des comparaisons techniques. Elle ne publie pas
les corps complets de chaque échange, ne vérifie pas l’identité d’un modèle
consommateur et ne mesure pas l’effet du contexte sur une réponse.

La campagne historique `gcr-pilot-20261107` est un essai fournisseur distinct sur
un service fictif. Le résultat conservé est `RUN` et `COMPLETED`, avec 560 réponses,
dont 433 signalant une limite de sortie. Les 294 réponses sans paire complète de
jugements ne sont pas 294 échecs sémantiques. Le plan public figé `NOT_RUN` reste
un document historique ; son état n’efface pas les résultats conservés ultérieurs.
La [réanalyse du 22 novembre](retained-pilot-analysis-2026-11-22.md) présente les
comptes, strates et limites vérifiables dans les agrégats distribués.

Le journal et les objets conservés de campagne constituent la source native.
Une copie locale est une copie de vérification, et une projection de statut est
dérivée. Les réponses privées et les jugements bruts ne sont pas distribués dans
cette archive. L’examen d’un reçu daté ne constitue pas une nouvelle campagne,
une authentification indépendante du fournisseur ou une preuve de fidélité
générale.

## Repères de lecture

- [Contrat de vérification](../docs/verification.md).
- [Consommateur de référence](../spec/reference/consumer.mjs).
- [Contrats d’observation](../docs/observations.md).
- [Harnais fournisseur](../spec/examples/semantic-boundaries/pilot-provider.mjs).
- [Réanalyse et agrégats conservés](retained-pilot-analysis-2026-11-22.md).

## Suivi des publications

Le compte rendu source distingue sa préparation initiale des publications et
lectures documentées ultérieurement. Les liens vers des demandes de fusion,
journaux CI et sources opérationnelles restreintes ne sont pas reproduits ici.
Leur absence ne vaut pas absence d’activité ; elle borne simplement la sélection
publique. Ce paquet ne réalise aucune vérification actuelle du service hébergé.

## English scope note

This is the minimized public source version of the historical observation
record. It omits workstation paths, a commercial pilot reference, production
identifiers and operational details. Context delivery, consumer admission and
provider execution remain distinct evidence categories. The retained pilot ran
on fictional subject matter; its aggregate analysis does not demonstrate general
reconstruction fidelity. The current public source is minimized; earlier history
is not erased. The preparation receipt records the selection, and executable reference modules and
retained experimental data remain unchanged.
