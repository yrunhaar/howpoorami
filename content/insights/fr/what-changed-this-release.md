---
slug: what-changed-this-release
title: "Ce qui a changé dans la dernière version de la WID"
description: "Note de version du 8 décembre 2026 : neuf jeux de données chargés comme référence, 15 060 lignes ; patrimoine WID à 2024, revenu à 2025. Rien à comparer encore."
---

# Ce qui a changé dans la dernière version de la WID

**In short:** il s'agit de la première version consignée dans notre journal des modifications, datée du 8 décembre 2026. Les neuf jeux de données ont été chargés comme référence : 15 060 lignes au total, avec la série de patrimoine de la World Inequality Database (WID) à 2024 et celle de revenu à 2025. Comme il n'existe rien d'antérieur à quoi comparer, aucun chiffre n'a encore « changé ». Les prochaines notes de version indiqueront ce qui a bougé.

## Pourquoi nous publions une note de version
Chaque chiffre de ce site provient d'un jeu de données public, actualisé de temps à autre. Lorsqu'une source révise ses estimations, un percentile, une part ou un classement peut bouger sans que rien n'ait changé dans le monde. Nous pensons que vous devez pouvoir le voir. Chaque note de version indique ce qui a été chargé, quelle année cela couvre et combien de chiffres ont bougé.

## Ce qui a été chargé
| Jeu de données | Source | Dernière période | Lignes |
|---|---|---|---|
| Distribution du patrimoine | WID | 2024 | 6 709 |
| Distribution du revenu | WID | 2025 | 2 480 |
| Séries de devises et de PPA | WID | 2025 | 3 440 |
| Distribution mondiale du revenu | Banque mondiale | millésime 20260922 | 1 750 |
| Population | Banque mondiale | 2025 | 217 |
| Indices des prix (IPC) | Banque mondiale | 2025 | 192 |
| Facteurs de conversion en PPA | Banque mondiale | 2025 | 208 |
| Revenu des ménages (Eurostat) | Eurostat | 2025 | 34 |
| Taux de change quotidiens | Taux de référence de la BCE via Frankfurter | 7 déc. 2026 | 30 |

*Source : nos fichiers de journal des modifications et de provenance, générés le 8 déc. 2026.*

Pour chaque jeu de données, le journal consigne les six mêmes éléments : la date, le jeu de données, le millésime d'origine et le millésime d'arrivée, le type de changement (ici « ajouté ») et le nombre de valeurs existantes qui ont changé (ici zéro).

## Comment lire une version
**Millésime.** Chaque source étiquette ses versions. La WID utilise la dernière année couverte, par exemple y2024 pour le patrimoine. Les séries de la Banque mondiale portent une année. Le taux de change utilise une date.

**Type.** « Ajouté » signifie qu'un jeu de données apparaît pour la première fois. Les entrées ultérieures devraient utiliser une autre étiquette lorsque des valeurs sont révisées, avec le nombre de chiffres concernés.

**Modifications.** Le nombre de lignes existantes dont la valeur diffère de la version précédente. Un nombre élevé ne signifie pas que le monde a changé ; il peut signifier que la source a révisé sa méthode.

## Pourquoi le patrimoine a un an de retard sur le revenu
La série de patrimoine de la WID s'arrête en 2024 et sa série de revenu en 2025. Nous n'avons pas vérifié pourquoi ; cette configuration est cohérente avec une compilation plus tardive des données de patrimoine que des données de revenu. Dans tous les cas, un chiffre de patrimoine et un chiffre de revenu sur la même page peuvent décrire des années différentes, et nous indiquons pour chacun sa propre année.

## Ce que cela signifie pour vous
Si vous avez enregistré un résultat des calculateurs, il a été produit avec cette référence. Lorsqu'une version ultérieure révisera votre percentile, vous en trouverez la raison ici et dans le [journal des modifications](/changelog). Si un chiffre vous paraît erroné, consultez notre [politique de corrections](/about#corrections).

## Quelle est la fiabilité de ces chiffres ?
Cet article décrit le processus de chargement, non la qualité des estimations sous-jacentes. La qualité est abordée dans [qui possède quoi](/insights/who-owns-what) et dans la méthodologie de la WID.

## FAQ
**Pourquoi 15 060 lignes ?** C'est la somme des neuf jeux de données du tableau ci-dessus.

**Cet article sera-t-il mis à jour ?** Non. Chaque version a sa propre note, générée à partir du journal des modifications.

**Qui produit les données sous-jacentes ?** Le World Inequality Lab, la Banque mondiale, Eurostat et la BCE. Nous les combinons et citons chacun.

## Sources
1. World Inequality Database, https://wid.world/data/ (accessed 8 Dec 2026).
2. World Inequality Lab, *World Inequality Report 2022*, methodology, https://wir2022.wid.world/methodology/ (accessed 8 Dec 2026).
3. World Inequality Database, codes dictionary, https://wid.world/codes-dictionary/ (accessed 8 Dec 2026).
4. European Central Bank, euro foreign exchange reference rates, https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html (accessed 8 Dec 2026).
5. Eurostat, income distribution and income inequality indicators (ilc_di01), https://ec.europa.eu/eurostat/databrowser/view/ilc_di01 (accessed 8 Dec 2026).
6. World Bank, International Comparison Program, https://www.worldbank.org/en/programs/icp (accessed 8 Dec 2026).
