import type { LandingBody } from "./types";

/** Long-form body per landing, in LANDING_ORDER. Placeholders: {min} {max} {p90} {us}. */
export const BODY_FR: readonly LandingBody[] = [
  { s: [
    ["Ce que « riche » signifie dans les données", "Les chercheurs ne définissent pas la richesse par un montant unique. Ils alignent tous les adultes du moins au plus fortuné et demandent où vous vous situez. Les 10 % du haut servent de repère courant pour l'aisance, et les 1 % du haut désignent les très riches. Ces deux seuils varient fortement d'un pays à l'autre, car les niveaux de patrimoine, les prix et les marchés du logement diffèrent. Le patrimoine désigne ici le patrimoine net : ce que vous possédez (logement, épargne, retraite, actions) moins ce que vous devez. Qui détient un bien de valeur et un gros emprunt peut avoir peu de patrimoine net, tandis qu'une personne aux économies modestes et sans dette peut se classer mieux que prévu. C'est pourquoi le sentiment d'aisance et la position dans la distribution divergent souvent."],
    ["Pourquoi vous ne vous sentez peut-être pas riche", "La plupart des gens se comparent à leurs voisins, collègues et amis, pas à l'ensemble du pays. Beaucoup de personnes parmi les 10 % du haut se disent de classe moyenne, parce que celles qu'elles côtoient leur ressemblent. La distribution offre une vue plus large, et le sommet est plus loin qu'on ne l'imagine. Une limite : les enquêtes auprès des ménages manquent les ménages les plus riches, c'est pourquoi la WID combine enquêtes, données fiscales et comptes nationaux. Ses estimations comptent parmi les plus rigoureuses, mais restent des estimations. Pour vous comparer par le revenu plutôt que par le patrimoine, voir le calculateur de centile de revenu."],
  ], f: [
    ["Suis-je riche ?", "Cela dépend de votre patrimoine net et de votre pays. Saisissez-le dans le calculateur : parmi les 10 % du haut des adultes, vous êtes à l'aise en comparaison, et parmi les 1 % du haut, très fortuné."],
    ["Qu'est-ce qui compte comme riche dans mon pays ?", "Il n'existe pas de seuil officiel. Nous montrons la part des adultes qui possèdent moins que vous et la part du patrimoine total détenue par les 10 % et 1 % du haut, pour que vous puissiez en juger."],
    ["Où me situe-je par rapport au monde ?", "Choisissez la vue mondiale dans le calculateur. Le patrimoine mondial est bien plus concentré qu'à l'intérieur de la plupart des pays, si bien qu'une position ordinaire chez vous peut être élevée à l'échelle du monde."],
    ["Le revenu ou le patrimoine, quelle est la meilleure mesure ?", "Ils répondent à des questions différentes. Le revenu est ce que vous recevez en un an, le patrimoine ce que vous détenez. Le patrimoine est beaucoup plus inégalement réparti que le revenu."],
    ["Pourquoi ne me sens-je pas riche ?", "On se compare le plus souvent à son entourage, et le patrimoine est surtout immobilisé dans le logement et la retraite plutôt qu'en liquidités. Le ressenti et la position sont deux choses distinctes."],
    ["Quelle est la précision ?", "C'est une estimation fondée sur la World Inequality Database pour l'année indiquée, et non un conseil financier. Votre résultat est calculé dans votre navigateur et n'est transmis nulle part."],
  ] },
  { s: [
    ["Comment calculer votre patrimoine net", "Additionnez ce que vous possédez : la valeur de votre logement, votre épargne et vos placements, les retraites auxquelles vous pourrez accéder et la valeur d'une entreprise. Soustrayez ensuite ce que vous devez : prêts immobiliers, crédits, cartes de crédit et dettes d'études. Le résultat est votre patrimoine net, qui peut être négatif si les dettes dépassent les actifs. Retenez la valeur estimée actuelle de chaque poste et ne comptez que ce qui vous appartient. La WID mesure le patrimoine par adulte : pour un couple qui détient tout en commun, divisez le total par deux avant de le saisir."],
    ["Lire l'échelle des centiles", "La montée n'est pas régulière. Dans la plupart des pays, l'écart entre le 10e et le 50e centile se compte en dizaines de milliers, alors que celui entre le 90e et le 99e est bien plus grand. Les centiles décrivent un rang, pas une distance ; regardez donc aussi les parts : la moitié inférieure des adultes ne détient ensemble que quelques points de pourcentage du patrimoine dans la plupart des pays."],
  ], f: [
    ["Qu'est-ce que le patrimoine net ?", "Tout ce que vous possédez moins tout ce que vous devez. Il peut être négatif."],
    ["Quel patrimoine net est correct pour mon âge ?", "Le patrimoine net augmente en général avec l'âge et culmine vers la retraite. Comparez-vous d'abord à l'adulte typique, puis consultez notre guide sur la mesure du patrimoine pour les effets d'âge."],
    ["Mon logement compte-t-il ?", "Oui. Pour la plupart des ménages, le logement, net de l'emprunt, est le principal actif."],
    ["Les retraites comptent-elles ?", "Les fonds de pension privés comptent. Les droits à la retraite publique ne figurent pas dans la mesure du patrimoine de la WID."],
    ["Le patrimoine net peut-il être négatif ?", "Oui. Si les dettes dépassent les actifs, il est inférieur à zéro. Dans certains pays, comme l'Afrique du Sud, la moitié inférieure a même une part de patrimoine cumulée négative."],
    ["Est-ce par adulte ou par ménage ?", "La WID mesure le patrimoine par adulte, en répartissant également celui du ménage entre ses membres adultes."],
  ] },
  { s: [
    ["Comment fonctionnent les centiles de revenu", "Alignez tous les adultes par revenu, du plus bas au plus haut. Votre centile est votre point sur cette ligne. Au 70e centile, 70 % des adultes gagnent moins que vous et 30 % gagnent plus. La WID publie le revenu national avant impôt par centile, qui inclut salaires, revenus d'indépendants et revenus du capital, avant impôts et transferts. Le revenu avant impôt et le revenu disponible donnent des réponses différentes, car impôts et prestations réduisent l'écart. Nous indiquons lequel sert à chaque chiffre et affichons l'année des données à côté de chaque valeur."],
    ["Pourquoi les résultats diffèrent d'autres calculateurs", "D'autres calculateurs peuvent utiliser le revenu du ménage, le revenu après impôt, une autre année ou une enquête qui manque le haut de la distribution. Le nôtre utilise le revenu par adulte de la WID, actualisé à la dernière année, et cite la source. Si deux outils divergent, comparez d'abord les définitions : individuel ou ménage, brut ou net, et quelle année."],
  ], f: [
    ["Avant ou après impôt ?", "Les centiles reposent sur le revenu national avant impôt de la WID. Le revenu disponible figure sur les pages pays où une source existe."],
    ["Individuel ou ménage ?", "Le revenu WID est par adulte. Saisissez votre propre revenu, pas celui du ménage."],
    ["Quel revenu correspond aux 10 % du haut dans mon pays ?", "Cela dépend du pays et de l'année. Sélectionnez votre pays dans le calculateur ou ouvrez sa page pour le seuil."],
    ["Pourquoi mon centile diffère-t-il d'autres calculateurs ?", "Définitions et années de données différentes. Voir la section ci-dessus pour savoir quoi comparer."],
    ["Tient-il compte du coût de la vie ?", "Les résultats par pays utilisent la monnaie locale. Les comparaisons entre pays emploient la parité de pouvoir d'achat de la Banque mondiale ; notre guide PPA l'explique."],
  ] },
  { s: [
    ["Deux façons de définir le milieu", "Les chercheurs retiennent deux définitions principales. L'une prend les 40 % du milieu de la distribution, entre les 50e et 90e centiles. L'autre, utilisée par l'OCDE, compte les ménages dont le revenu se situe entre 75 % et 200 % du revenu médian. Aucune ne juge un mode de vie ou un statut : il s'agit d'une position. Beaucoup de personnes parmi les 10 % du haut se disent de classe moyenne, car elles se comparent à celles qui les entourent. Le calculateur indique dans quelle tranche vous vous trouvez réellement."],
    ["La classe moyenne se réduit-elle ?", "Dans de nombreux pays, le milieu détient depuis les années 1980 une part décroissante du revenu et du patrimoine nationaux, tandis que le haut a progressé. C'est un constat sur des parts, pas sur la situation absolue des personnes du milieu. Les deux peuvent être vrais en même temps."],
  ], f: [
    ["Qu'est-ce que la classe moyenne ?", "Il n'existe pas de définition unique. Nous retenons les 40 % du milieu des adultes par revenu et mentionnons la plage de l'OCDE, de 75 % à 200 % du revenu médian."],
    ["Quel revenu est de classe moyenne dans mon pays ?", "Cela dépend du pays. Choisissez-le dans le calculateur pour voir la tranche entre les 50e et 90e centiles."],
    ["Pourquoi tant de gens se disent-ils de classe moyenne ?", "On se compare à ses pairs, et peu de gens voient la distribution entière."],
    ["La classe moyenne se réduit-elle ?", "Sa part du revenu et du patrimoine a diminué dans de nombreux pays depuis les années 1980. Voir la tendance sur les pages pays."],
    ["La taille du ménage compte-t-elle ?", "Oui. La WID mesure par adulte. Un ménage avec plusieurs actifs ou des personnes à charge appelle une autre comparaison."],
  ] },
  { s: [
    ["Les 1 % du haut en revenu ou en patrimoine ?", "Faire partie des 1 % du haut en revenu et des 1 % du haut en patrimoine sont deux choses différentes. Un gros salaire peut ne posséder encore que peu, et une personne retraitée peut détenir un grand patrimoine avec un revenu modeste. Utilisez le calculateur pour les deux et comparez. Les seuils dépendent aussi du pays, de l'année et de la définition ; nous montrons donc des parts issues d'une seule source (WID) et évitons des montants uniques en dollars pour le monde entier, qui masqueraient ces différences."],
    ["Leur part a-t-elle augmenté ?", "Dans de nombreux pays, la part de patrimoine des 1 % du haut a augmenté depuis les années 1980. Les chercheurs la relient aux politiques fiscales, du travail et des prix des actifs. Les pages pays montrent la tendance depuis 1980, avec source et année pour chaque chiffre. Les données d'enquête manquent le sommet, les parts réelles peuvent donc être plus élevées. Votre usage de la page compte aussi : les parts répondent à « combien est détenu en haut », le calculateur à « où suis-je ». Saisissez votre chiffre pour votre pays puis comparez-le au tableau : la distance entre votre position et les 1 % du haut est souvent plus grande qu'on ne le pense, et c'est cet écart, plus que le rang, qu'étudie la recherche."],
  ], f: [
    ["De combien ai-je besoin pour être parmi les 1 % du haut dans mon pays ?", "Cela dépend du pays. Le calculateur estime votre position ; les pages pays montrent les parts détenues."],
    ["Que sont les 1 % du haut mondiaux ?", "Choisissez la vue mondiale dans le calculateur. Les 1 % du haut mondiaux se situent bien au-dessus des 1 % nationaux dans la plupart des pays plus pauvres."],
    ["Les 1 % du haut en revenu ou en patrimoine ?", "Ils diffèrent. Cette page montre les deux parts pour chaque pays."],
    ["Combien possèdent les 1 % du haut ?", "Entre {min} et {max} du patrimoine privé dans les pays de nos données (WID, 2024)."],
    ["La part des 1 % du haut a-t-elle augmenté ?", "Dans de nombreux pays, oui, depuis les années 1980. Voir la série sur chaque page pays."],
  ] },
  { s: [
    ["Un bilan de patrimoine en cinq minutes", "Listez vos actifs : valeur de marché de votre logement, liquidités et épargne, placements, valeur d'une retraite dont vous pouvez disposer, et valeur d'une entreprise ou d'un véhicule que vous pourriez vendre. Listez ensuite vos dettes : prêt immobilier, prêts étudiants, financement automobile, cartes de crédit. Actifs moins dettes donnent votre patrimoine net. Soyez réaliste : retenez le prix de vente d'aujourd'hui, non le prix payé ni l'espoir. Écartez ce que vous ne pourriez raisonnablement pas vendre, comme un droit à la retraite publique, et ne comptez pas ce qui appartient seulement à votre conjoint."],
    ["Pourquoi le chiffre bouge", "Le patrimoine net varie avec les prix de l'immobilier, les marchés boursiers et les taux de change : une lecture n'est qu'un instantané. Les jeunes adultes sont souvent proches de zéro car dettes et actifs s'équilibrent, puis progressent à mesure que les emprunts diminuent et que la retraite se constitue. Un résultat négatif est courant en début de vie et dit peu de l'avenir. Les seuils sont des estimations tirées de la forme de la distribution publiée, en dollars américains aux taux du marché. Servez-vous-en pour situer votre tranche, pas pour lire un rang exact."],
  ], f: [
    ["Comment calculer mon patrimoine net ?", "Additionnez tout ce que vous possédez à sa valeur de vente actuelle et soustrayez tout ce que vous devez. Le résultat est votre patrimoine net."],
    ["Dois-je inclure mon logement ?", "Oui, à sa valeur de marché moins l'emprunt restant. Pour la plupart des ménages, c'est le poste le plus important."],
    ["Et si mon patrimoine net est négatif ?", "C'est normal après un emprunt ou des prêts étudiants récents. Saisissez zéro ou la valeur négative : le calculateur vous placera près du bas, là où débutent de nombreux jeunes adultes."],
    ["Mes chiffres sont-ils envoyés quelque part ?", "Non. Le calcul se fait dans votre navigateur et rien de ce que vous saisissez n'est enregistré ni transmis."],
    ["Est-ce un conseil financier ?", "Non. L'outil vous compare à des statistiques publiées, sans évaluer vos finances ni rien recommander."],
  ] },
  { s: [
    ["La richesse est un rang, et la barre dépend du pays", "Une somme fixe ne peut définir la richesse, car le même montant offre des vies très différentes et un rang très différent selon le pays. Une approche courante consiste à choisir un rang, comme les 10 % du haut, et à demander ce qu'il faut pour l'atteindre. Cette question a une réponse dans chaque pays. Le tableau donne les seuils d'entrée estimés. Ce sont les écarts entre les paliers qui comptent : des 10 % aux 1 % du haut, la distance est bien plus grande que de la médiane aux 10 % du haut."],
    ["Être riche ou se sentir riche", "L'essentiel du patrimoine est dans le logement et la retraite, que l'on ne peut pas dépenser ; un ménage des 10 % du haut sur le papier peut se sentir ordinaire. On se compare aussi à son entourage. Être riche par le rang décrit une position dans une distribution, pas un niveau de vie ni un jugement. Si votre question porte sur le revenu, le calculateur de centile de revenu y répond, et les deux divergent souvent : un gros salaire en début de carrière peut aller avec peu de patrimoine, et un propriétaire retraité avec beaucoup de patrimoine et un revenu modeste."],
  ], f: [
    ["De quelle somme a-t-on besoin pour être riche ?", "Cela dépend du pays et du rang que vous appelez riche. Le tableau donne les seuils d'entrée des 10 %, 1 % et 0,1 % du haut."],
    ["Un million de dollars, est-ce être riche ?", "Dans de nombreux pays, un patrimoine net d'un million de dollars se situe parmi les 10 % du haut ou au-dessus, mais dans les pays les plus riches il est plus proche des derniers déciles. Consultez le tableau de votre pays."],
    ["Ces chiffres sont-ils exacts ?", "Non. Ce sont des estimations construites à partir de la distribution WID publiée, la queue supérieure étant ajustée par une courbe de Pareto standard."],
    ["Pourquoi des dollars américains ?", "Pour comparer les pays dans un seul tableau. Le calculateur accepte la monnaie locale et la convertit."],
    ["La propriété immobilière compte-t-elle ?", "Oui. Le patrimoine est net : biens immobiliers, épargne, retraites et actions moins dettes."],
  ] },
  { s: [
    ["Ce que signifient les 10 % du haut en revenu", "Les 10 % du haut forment le groupe au-dessus du 90e centile : neuf adultes sur dix gagnent moins. C'est la frontière habituelle entre aisance et grande aisance dans la recherche sur la distribution, bien en dessous des 1 % du haut. Le seuil est le revenu le plus bas du groupe, non la moyenne. Le revenu moyen des 10 % du haut est plus élevé, car les plus hauts revenus le tirent vers le haut."],
    ["Avant impôt, individuel et ménage", "Ces chiffres sont par adulte et avant impôts et transferts ; ils ne correspondent donc pas à un chiffre de ménage après impôt. Un couple dont les deux membres sont dans les 10 % du haut peut se situer bien au-dessus du seuil de ménage d'une enquête. Si vous gagnez moins que le seuil, votre ménage peut le dépasser une fois les revenus additionnés. Pour une comparaison juste, utilisez votre revenu avant impôt, de la même année que les données, et choisissez le pays où vous vivez."],
  ], f: [
    ["Quel revenu correspond aux 10 % du haut ?", "Cela dépend du pays. Utilisez le calculateur ou le tableau pour le seuil avant impôt en dollars."],
    ["Est-ce avant ou après impôt ?", "Avant impôt. La WID publie le revenu national avant impôt par adulte."],
    ["Est-ce un revenu individuel ou de ménage ?", "Par adulte. Utilisez votre propre revenu, pas celui du ménage."],
    ["En quoi cela diffère-t-il des 1 % du haut ?", "Les 1 % du haut forment une barre bien plus haute. Voir la page des 1 % du haut pour les parts de patrimoine et de revenu à ce niveau."],
    ["Les données sont-elles récentes ?", "L'année du revenu est indiquée à côté de chaque chiffre. Les valeurs sont en dollars américains aux taux de change du marché de cette année."],
  ] },
  { s: [
    ["Pourquoi l'écart compte", "Une moyenne très supérieure à la médiane signale un patrimoine concentré : plus le rapport est grand, plus la moyenne surestime ce que possède une personne typique. Si un titre annonce que le ménage moyen détient une grosse somme, vérifiez s'il s'agit de la moyenne ou de la médiane avant de conclure sur votre propre position. Comparez les rapports d'une ligne à l'autre. Les pays au rapport modeste partagent le patrimoine plus également, un rapport élevé signale que le haut détient l'essentiel du total."],
    ["Utiliser la médiane vous-même", "Saisissez votre patrimoine net dans le calculateur pour votre pays. Au-dessus de la médiane, vous possédez plus que la moitié des adultes. N'oubliez pas que les âges diffèrent : l'adulte médian de vingt ans détient bien moins que celui de cinquante ans ; comparez-vous si possible à votre classe d'âge."],
  ], f: [
    ["Qu'est-ce que le patrimoine net médian ?", "Le montant en dessous duquel se trouve la moitié des adultes et au-dessus duquel se trouve l'autre moitié."],
    ["Pourquoi la moyenne est-elle bien plus élevée ?", "Parce qu'un petit groupe détient de très grandes fortunes, qui augmentent le total divisé par le nombre d'adultes."],
    ["Le patrimoine net est-il par adulte ou par ménage ?", "Par adulte. La WID répartit également le patrimoine du ménage entre ses membres adultes."],
    ["Les montants sont-ils en monnaie locale ?", "Le tableau montre chaque pays dans sa propre monnaie : comparez donc le rapport, pas les montants."],
    ["Quelle est la meilleure mesure ?", "La médiane pour la personne typique, la moyenne pour la taille du total national."],
  ] },
  { s: [
    ["Comment lire le coefficient de Gini", "Le Gini résume toute la distribution en un nombre, ce qui facilite le classement mais cache où se situe l'écart. Deux pays peuvent avoir le même Gini et différer par la part des 1 % du haut face au milieu. Les parts du tableau montrent la forme que le nombre unique dissimule. Un Gini de patrimoine très élevé ne signifie pas qu'un pays est pauvre. Il signifie que le patrimoine y est concentré, quel qu'en soit le niveau."],
    ["Réserves", "Les enquêtes manquent les ménages les plus riches ; la WID les combine donc aux données fiscales et aux comptes nationaux. Les estimations pour les pays à peu de données fiscales reposent sur davantage d'hypothèses. Comparez les pays pour la même année et traitez les petites différences entre voisins comme du bruit. Le patrimoine est aussi mesuré par adulte, non par ménage, et net de dettes. Un pays au vaste marché hypothécaire peut afficher une part de la moitié inférieure plus faible que son revenu ne le suggère, ce qui renseigne plus sur le financement du logement que sur la vie des gens. Utilisez le tableau pour la forme de chaque distribution, puis ouvrez une page pays pour sa tendance depuis 1980 et les sources de chaque chiffre."],
  ], f: [
    ["Quel pays a la plus forte inégalité de patrimoine ?", "Le classement par Gini et par part des 1 % du haut peut différer. Le tableau liste les dix plus élevés selon le Gini dans nos données."],
    ["Qu'est-ce que le coefficient de Gini du patrimoine ?", "Un nombre de 0 à 1 qui résume l'inégalité de répartition du patrimoine. Plus il est élevé, plus il est concentré."],
    ["Le patrimoine est-il plus inégal que le revenu ?", "Oui, dans tous les pays de nos données. Les Gini de patrimoine sont bien plus élevés que ceux du revenu."],
    ["D'où viennent ces chiffres ?", "De la World Inequality Database, avec l'année des données à côté de chaque chiffre."],
    ["Puis-je voir mon propre pays ?", "Choisissez-le dans le calculateur ou ouvrez sa page pour la distribution complète et la tendance."],
  ] },
  { s: [
    ["Un monde d'adultes, classés", "Ici, tous les adultes de la planète sont alignés du moins au plus fortuné, quel que soit le pays. Cela mêle des niveaux de prix et des monnaies très différents : le résultat renseigne sur des avoirs aux taux de change du marché, pas sur des niveaux de vie. Comme le patrimoine des pays riches est élevé comparé au reste du monde, un adulte au milieu de la distribution d'un pays riche figure souvent parmi les 10 % du haut mondiaux."],
    ["Pourquoi la vue mondiale surprend", "Une comparaison mondiale montre qu'une grande part de la distance entre les personnes est une distance entre pays. Un pécule modeste dans un pays à revenu élevé peut se classer haut à l'échelle mondiale, alors que le même pouvoir d'achat réel dans un pays à faible revenu paraît bien plus grand localement. Ce n'est pas une raison de se sentir riche ou coupable. C'est une raison de regarder les deux vues : la comparaison avec ses voisins et celle avec tout le monde."],
  ], f: [
    ["Où me situe-je par rapport au monde ?", "Saisissez votre patrimoine net dans le calculateur ci-dessus, réglé sur la distribution mondiale, et lisez votre centile."],
    ["Quel patrimoine net me place parmi les 10 % du haut mondiaux ?", "Environ {p90} de patrimoine net, estimé à partir de la distribution mondiale de la WID."],
    ["Pourquoi le patrimoine mondial est-il si concentré ?", "Le patrimoine est concentré à l'intérieur des pays, et les pays les plus riches détiennent l'essentiel du total."],
    ["Les monnaies sont-elles converties ?", "Oui, aux taux de change du marché, sans ajustement aux prix locaux."],
    ["En quoi est-ce différent de la vue par pays ?", "La vue par pays vous classe parmi vos compatriotes. La vue mondiale vous classe parmi tous les adultes."],
  ] },
  { s: [
    ["Ce qu'est la moitié inférieure", "Les 50 % du bas sont tous les adultes sous la médiane. Par définition, ils comptent la moitié des adultes : en faire partie est courant et ne dit rien de l'effort ou du caractère. Ce qui change d'un pays à l'autre, c'est la part du total que reçoit cette moitié. Pour le revenu, elle reçoit généralement bien moins du quart du total, et pour le patrimoine seulement quelques points de pourcentage."],
    ["Pourquoi la part de patrimoine peut être négative", "Le patrimoine est égal aux actifs moins les dettes. Dans quelques pays, les dettes totales de la moitié inférieure dépassent ses actifs, et sa part cumulée est donc inférieure à zéro. Cela vient surtout des emprunts immobiliers et des prêts étudiants de personnes ayant peu d'actifs, et peut coexister avec un revenu élevé plus tard. Un rang bas aujourd'hui est un instantané. L'âge compte beaucoup, et beaucoup de personnes montent dans la distribution au fil de leur carrière."],
  ], f: [
    ["Suis-je dans les 50 % du bas ?", "Si votre revenu est inférieur à la médiane de votre pays, oui. Utilisez le calculateur pour votre centile."],
    ["La moitié inférieure est-elle pauvre ?", "Pas nécessairement. C'est un rang, pas un seuil de pauvreté. Les seuils de pauvreté reposent sur des montants fixes."],
    ["Combien possèdent les 50 % du bas ?", "Aux États-Unis, environ {us} du patrimoine privé. Le tableau montre neuf grands pays."],
    ["Le patrimoine de la moitié inférieure peut-il être négatif ?", "Oui, lorsque ses dettes dépassent ses actifs, comme en Suède ou en Afrique du Sud."],
    ["L'âge compte-t-il ?", "Énormément. Les jeunes adultes sont souvent dans la moitié inférieure pour le patrimoine et montent avec l'âge."],
  ] },
];
