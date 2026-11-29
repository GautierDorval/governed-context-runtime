# Runtime de contexte gouverné

**Donner aux agents IA un contexte qu’ils peuvent vérifier.**

Le [contrôle du 16 novembre](../../records/observation-scope-2026-11-16.md) distingue livraison du contexte et preuve d’inférence et vérifie un `RUN` fournisseur conservé. Dans ce guide, `NOT_RUN` décrit le plan public figé ou un essai daté, pas l’état actuel de toutes les campagnes. Une exécution terminée n’est pas une conclusion de fidélité.

Le Runtime de contexte gouverné distribue des packs de contexte précompilés et versionnés, avec leurs sources et leurs limites d’interprétation, pour une tâche déclarée. Le consommateur choisit une intention canonique. L’interface ne déduit pas l’intention d’un texte libre, ne compose pas de pack à la requête, ne génère pas de réponse et ne juge pas un modèle.

[Ouvrir l’instance hébergée](https://context.gautierdorval.com/). L’instance de gautierdorval.com est accessible par HTTP et un adaptateur MCP distinct. Ce dépôt public fournit les contrats proposés, les vérificateurs, les guides d’intégration et des exemples exécutables hors ligne pour cette instance, avec son vocabulaire fermé d’intentions et ses identifiants historiques. Le site demeure la source canonique de sa doctrine. Cette référence ne crée aucune nouvelle racine d’autorité.

## Ce qui est utilisable aujourd’hui

| Votre objectif | Ressource disponible | Portée |
|---|---|---|
| Obtenir un contexte déclaré | [Guide de l’instance hébergée](instance.md) | Corpus de gautierdorval.com, avec compatibilité des clients documentée séparément. |
| Examiner et vérifier les artefacts | [Guide de vérification](../verification.md) | Vérification complète de l’instantané sous une référence de confiance choisie séparément. |
| Apprendre le parcours hors ligne | [Démonstration locale](#essayer-localement) | Données fictives et clés de test, sans appel à un modèle. |
| Inspecter un pack complet | [Kit consommateur](reproduction.md) | Admission, inspection et permission restent distinctes. |
| Comprendre les limites sémantiques | [Exemple et glossaire](pack-semantics.md) | Exercice fictif, sans réponse de modèle observée. |
| Examiner les preuves locales | [Qualification](qualification.md) | Actifs conservés et adaptateur local, sans diagnostic hébergé courant. |
| Préparer une comparaison | [Pilote à quatre conditions](../model-comparison.md) | 560 réponses prévues par configuration, **NOT_RUN**. |

## Quand le contexte perd son sens

Exemple fictif : « Disponible au Québec après validation technique » est résumé en « Disponible au Canada ». Le service est reconnaissable, mais une condition et le périmètre géographique ont changé. Le projet explore comment fournir les sources et les limites de contexte sous une forme identifiable et vérifiable avant d’évaluer ce que l’agent en restitue. Cet exemple ne décrit ni un résultat de modèle observé, ni un pack métier disponible.

Chaque pack est déclaré pour une tâche, porte une version reproductible et rend explicites ses limites d’interprétation. Le consommateur peut examiner le contexte reçu avant de l’utiliser. La fidélité de la réponse produite par l’agent s’évalue séparément.

## De la sélection à l’utilisation

![Le consommateur choisit l’intention et la langue. Le runtime distribue le pack précompilé. La vérification et la permission restent locales au consommateur. L’agent produit sa réponse ; toute évaluation externe de cette réponse constitue une étape distincte.](../../assets/architecture.fr.svg)

Le consommateur choisit l’intention et la langue. Le runtime distribue le pack précompilé. La vérification et la permission restent locales au consommateur. L’agent produit sa réponse ; toute évaluation externe de cette réponse constitue une étape distincte.

## Portée de l’instance

L’instance de gautierdorval.com est accessible par HTTP et un adaptateur MCP distinct. Ce dépôt public fournit les contrats proposés, les vérificateurs, les guides d’intégration et des exemples exécutables hors ligne pour cette instance, avec son vocabulaire fermé d’intentions et ses identifiants historiques. Le site demeure la source canonique de sa doctrine. Cette référence ne crée aucune nouvelle racine d’autorité.

## Articulation avec MCP et WebMCP

[MCP](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) permet aux clients de découvrir et d’appeler des outils ; des ressources peuvent aussi transporter du contexte. Le [guide de l’instance](instance.md) décrit l’adaptateur MCP distinct et ses contrôles datés par client. Un transport réussi ne suffit pas à rattacher un pack reçu à un instantané vérifié.

[WebMCP](https://webmachinelearning.github.io/webmcp/) expose des outils depuis une page dans un navigateur compatible. Ces outils peuvent rechercher, lire ou retourner du contexte, ainsi qu’exécuter des actions. Le brouillon examiné le 25 octobre 2026, daté du 20 octobre 2026, utilise `document.modelContext` ; c’est un brouillon de groupe communautaire, ni un standard W3C ni un document de sa Standards Track. Les descriptions, schémas de paramètres et annotations des outils ne certifient ni leur comportement réel ni la fidélité des réponses. La validation des entrées, les règles métier et l’autorisation relèvent des implémentations concernées.

Le Runtime fournit un contexte précompilé pour une intention choisie par le consommateur. Cette référence définit le parcours de vérification des artefacts. Le consommateur choisit toujours sa référence de confiance, vérifie l’instantané complet et décide de l’admission et de l’usage permis. L’intégrité n’établit ni la vérité ni le respect des limites d’interprétation du pack. La publication et la découverte n’établissent ni l’utilisation ni un bénéfice mesuré.

WebMCP pourrait fournir une autre interface vers ce parcours, mais cette référence ne contient aucune passerelle WebMCP. Il s’agit d’une possibilité architecturale, sans engagement d’implémentation : la réussite du vérificateur n’établit ni l’interopérabilité WebMCP, ni la compatibilité avec un client agent particulier, ni un effet sur ses réponses. Le plan figé à quatre conditions conserve **NOT_RUN** ; les résultats fournisseur ultérieurs restent distincts.

## Version de référence

L’édition de référence 0.3.1-proposed est une préversion dont les contrats restent proposés. Citer v0.3.1-proposed et le commit exact exécuté ; la release GitHub atteste sa publication. Le service hébergé suit un cycle de publication distinct. Ce dépôt contient le code de référence hors ligne et des exemples fictifs, sans regrouper le service hébergé, son corpus de production ou un déploiement clé en main pour d’autres domaines. L’étiquette de publication historique et ce candidat ultérieur désignent des sélections distinctes. Épingler le commit exact et les empreintes des fichiers ; une étiquette Git seule ne garantit pas l’immutabilité.

## Citation et cadre théorique

Gautier Dorval a publié sur Zenodo, le 29 novembre 2026, la version
`0.3.1-proposed+snapshot.a5ee6b3` de Governed Context Runtime. Elle contient le
code de référence pour sélectionner un paquet de contexte, en vérifier
l’intégrité et décider de son admission selon la politique locale du consommateur.

[Citer cette version du logiciel · DOI 10.5281/zenodo.24659373](https://doi.org/10.5281/zenodo.24659373) ·
[Accéder aux fichiers sur Zenodo](https://zenodo.org/records/24659373) ·
[Référence bibliographique](../../CITATION.cff).

L’archive correspond au [commit `a5ee6b3`](https://github.com/GautierDorval/governed-context-runtime/tree/a5ee6b34f7015dbac98787ce6a8194900b34e3c6).
Pour reproduire un travail effectué à partir d’une autre révision, consignez aussi
le commit exécuté. L’édition historique `0.3.1-proposed` date du 6 novembre 2026.
Le service hébergé suit son propre cycle de déploiement.

La [monographie sur la gouvernance interprétative](https://doi.org/10.5281/zenodo.24422492)
développe le cadre théorique. Les droits du logiciel et de l’archive sont répartis
par composant dans [NOTICE.md](../../NOTICE.md) et dans le fichier `RIGHTS.md` du ZIP.

## Choisir le contexte

Sélectionner representation-gap lorsqu’une réponse de modèle déjà identifiée semble déformer la représentation de l’entité ou de la doctrine publiée. Choisir explicitement la langue. Lire le registre fermé, sélectionner l’identité exacte du pack et lier son contenu et son manifeste détaché à une racine de corpus épinglée séparément avant utilisation.

## Essayer localement

La démonstration existante porte sur un atelier fictif et la distinction entre une politique explicative et une permission d’agir.

Exécuter npm run demo à la racine du paquet pour l’exercice hors ligne. Son jeu d’essai fictif fournit un reçu signé, une politique de clé publique de test, la racine attendue, l’instantané et toutes les archives nécessaires. L’horloge fixe appartient à l’exercice, sans prouver une fraîcheur actuelle. Aucune installation, aucun compte privé, téléchargement ou appel à un modèle n’est requis. Pour l’instance hébergée, suivre le guide d’intégration et choisir séparément une racine de corpus attendue. Les clés de la démonstration n’établissent pas une infrastructure de signature de production.

```powershell
npm run demo
npm test
```

Node.js 24.17.0 ou supérieur. Exécuter à la racine du dépôt. État final attendu de la démonstration : `VERIFIED_FICTIONAL_CONTEXT`.

## Permission locale

La vérification établit l’intégrité des octets selon le format déclaré. Le consommateur prend ensuite sa propre décision de permission bornée. Une signature JWS valide ne prouve ni vérité, ni identité réelle, ni fidélité du modèle, ni autorité d’exécution, ni état ultérieur de révocation. DSSE et JWS détaché sont des formats distincts.

## Limite d’intégrité unitaire

Vérifier l’instantané complet avant d’utiliser une unité. L’enveloppe historique v0 couvre les champs textuels et contextuels énumérés, mais pas la valeur source sélectionnée, son type ni les transformations permises et interdites. Leurs octets sources et leurs registres sont couverts séparément par l’instantané épinglé. Cela établit l’intégrité, sans prouver que la phrase exprime correctement le sens de la source. Aucun juge sémantique ne s’exécute dans le runtime.

## Signatures historiques

L’inspection historique d’une signature ne permet pas d’autoriser un usage courant. Le parcours consommateur revérifie toujours le reçu original en mode courant selon sa politique locale. Une date signée par la même clé ne constitue pas un témoin temporel indépendant. Une clé retirée ne peut autoriser un usage courant ; une clé révoquée est refusée même pour l’historique. Une politique hors ligne ne permet pas d’établir une compromission ultérieure.

## Applications à explorer

| Application envisagée | Besoin de contexte | Ce qui reste à éprouver |
|---|---|---|
| Assistants métier et documentation | Fournir une offre, une définition ou une politique avec ses conditions, exclusions et sources. | Corpus métier adapté, coût d’intégration et préservation des conditions dans les réponses. |
| Systèmes multiagents | Identifier la version de contexte transmise entre étapes et conserver ses références. | Transmission réelle des contraintes, gestion des résumés et des versions par les consommateurs. |
| Audit de réponses IA | Relier un essai au contexte fourni, puis comparer la réponse à ses conditions. | Captures externes, protocole d’évaluation et résultats comparatifs. |

Ces applications restent à explorer, sans intégration déployée revendiquée. Le service actuel conserve son catalogue d’intentions déclaré. Ces exemples n’ajoutent aucun pack, aucune intégration native ni disponibilité commerciale.

## Quand une page suffit

Une page canonique statique suffit pour une définition simple ou une citation éditoriale ordinaire. Le pack est utile lorsque le consommateur a besoin de la sélection déclarée, de ses dépendances et de leur portée d’intégrité ensemble. Sa forme ne lui confère aucune autorité supplémentaire.

## Preuves

Séparer les observations datées du producteur sur l’instance hébergée, la vérification technique locale et les expériences externes sur des modèles. Une archive de données, une projection publique, cette documentation et un paragraphe du site peuvent décrire la même archive. Ce ne sont pas quatre confirmations indépendantes. Les effets sur la fidélité des réponses restent à évaluer.

La fidélité d’une réponse s’examine séparément de la livraison du contexte. La [définition de la fidélité interprétative](https://gautierdorval.com/definitions/fidelite-interpretative/), la [grille publique de fidélité](https://github.com/GautierDorval/interpretive-governance-test-suite/blob/cf61a18ab86d547443d6c0962d4c20ad9ed796f1/scoring-models/fidelity-score.md) de la suite de tests (en anglais) et les observations datées ont des rôles distincts : définir la propriété, fournir un instrument et consigner ce qui a été observé. Le [dossier T3](../../evidence/mcp-apps-t3-2026-10-27/README.md) reste un cas borné : cinq listes, onze entrées, revue côté producteur.

[Observations datées et portée des preuves](../../evidence/README.md) · [Définition, instrument et observations](../../evidence/README.md#answer-fidelity-definition-instrument-and-observations) (en anglais)

## Limites

La publication evidence/publication.json est synthétique. Son empreinte permet de vérifier l’intégrité de cette projection ; elle n’authentifie pas sa source et ne mesure pas l’instance hébergée. Les observations datées du producteur sur cette instance sont publiées séparément. Cette projection n’établit ni la complétude de la source privée, ni le déploiement courant, ni l’adoption spontanée, ni les effets causaux sur les réponses de modèles.

![Dans la démonstration fictive, une racine et une politique de clé de test épinglées localement précèdent la vérification du reçu. L’instantané complet lie ensuite archives, profils, identités de packs, références d’unités, octets sources et registres de transformations. Les deux étapes doivent réussir avant l’inspection locale. La référence de confiance fournie est pédagogique, sans constituer un service de signature de production.](../../assets/verification.fr.svg)

Dans la démonstration fictive, une racine et une politique de clé de test épinglées localement précèdent la vérification du reçu. L’instantané complet lie ensuite archives, profils, identités de packs, références d’unités, octets sources et registres de transformations. Les deux étapes doivent réussir avant l’inspection locale. La référence de confiance fournie est pédagogique, sans constituer un service de signature de production.

[Vérification](../verification.md) · [Schémas](../schemas.md) · [Preuves](../../evidence/README.md) · [Sécurité](../../SECURITY.md) · [Droits](../../NOTICE.md)

## Inspection locale du pack complet

[Kit de reproduction](reproduction.md) · [Sémantique des packs](pack-semantics.md) · [Protocole comparatif préparé](../model-comparison.md).

[Exécution du pilote avec fournisseurs](provider-pilot.md) : tentatives durables, budget commun, deux juges automatiques et statut opérationnel privé. Le résultat de campagne est distinct du plan réutilisable et de la qualification synthétique locale.

[Qualification hors ligne](qualification.md) · [Contrats des observations](observations.md) · [Diagnostic hébergé](hosted-diagnostics.md) · [Préversion de référence](../release-0.3.1-proposed.md). Le plan figé à quatre conditions conserve **NOT_RUN**.

## Compagnon MCP Apps local

[Choisir et inspecter un pack fictif entier](mcp-apps.md), puis demander explicitement sa lecture par l’outil texte. L’[observation T3](../../records/mcp-apps-2026-10-26.md#selector-to-answer-qualification-t3-2026-10-27) couvre le parcours du bouton à la réponse pour un pack français dans Claude Desktop 3.6556.2.0, après une annulation préalable ; les 11 éléments demandés sont identiques. Aucun essai réel anglais ni conclusion de fidélité générale. Le canal natif de mise à jour du contexte reste expérimental et non qualifié. Le plan comparatif figé conserve **NOT_RUN**. [Comparer hors ligne la réponse T3 conservée](../../evidence/mcp-apps-t3-2026-10-27/README.md). Le contrôle public des cinq listes est distinct de la lecture éditoriale de Codex et des preuves privées de transport. Les échecs fonctionnels et réponses négatives du canal natif ne prouvent pas une non-remise interne.

[Découverte, schémas épinglés et sens des versions](instance.md#déclaration-de-découverte-et-éditions-épinglées).
