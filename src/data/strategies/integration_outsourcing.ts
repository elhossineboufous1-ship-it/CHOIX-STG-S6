/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrategyChapter } from "../../types";

export const INTEGRATION_OUTSOURCING_CHAPTERS: { [strategySlug: string]: { [chapterId: number]: StrategyChapter } } = {
  integration: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "L'intégration verticale consiste pour une entreprise à étendre ses activités le long de sa chaîne de valeur industrielle en prenant le contrôle d'étapes de production ou de commercialisation situées en amont (fournisseurs, matières premières, logistique amont) ou en aval (réseau de distribution, logistique de livraison, services après-vente).",
      academicInsight: "Elle s'analyse comme le choix stratégique de remplacer les relations de marché par des relations hiérarchiques (internalisation)."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "L'intégration existe pour contrecarrer les défaillances du marché libre. Lorsqu'un marché est instable, monopolistique, ou sujet à de fortes asymétries d'information, les entreprises s'intègrent verticalement pour garantir la continuité de leurs opérations et s'approprier les rentes économiques de leurs partenaires.",
      academicInsight: "Elle répond à une volonté de sécurisation stratégique absolue de l'approvisionnement ou des débouchés."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique de l'intégration est dominée par la Théorie des Coûts de Transaction d'Oliver Williamson (Prix Nobel d'Économie). Plus les transactions requièrent des 'actifs spécifiques' (équipements sur mesure, proximité géographique exclusive), plus le risque d'opportunisme post-contractuel des partenaires est fort. L'internalisation élimine ces frictions contractuelles. Elle permet aussi de capter la double marge industrielle (Double Marginalisation) et d'ériger des barrières à l'entrée colossales (les concurrents n'ont plus accès aux intrants ou aux distributeurs).",
      academicInsight: "Elle remplace le système de prix du marché par l'autorité administrative interne (la hiérarchie de Coase)."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "L'intégration verticale est optimale quand : 1) Les fournisseurs ou distributeurs détiennent un pouvoir de négociation excessif qui étrangle les marges de l'entreprise. 2) Les matières premières requises sont critiques et sujettes à de graves pénuries ou à une forte instabilité géopolitique. 3) Les actifs industriels nécessaires sont hautement spécifiques (ex: Slurry Pipeline d'OCP). 4) La qualité finale du produit dépend d'une traçabilité absolue.",
      academicInsight: "Situation de marché idéale : Marché amont oligopolistique ou réseau aval défaillant."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "Ne choisissez pas cette stratégie si : 1) Les technologies amont ou aval évoluent à un rythme frénétique, car l'intégration liera l'entreprise à une technologie obsolète sous forme d'actifs fixes lourds. 2) L'entreprise manque d'expertise managériale pour gérer des métiers fondamentalement différents (ex: un constructeur de voitures gérant des mines de fer). 3) Les barrières de sortie de l'amont ou de l'aval sont extrêmes.",
      academicInsight: "L'intégration verticale détruit de la valeur lorsque les coûts de gestion internes (frais administratifs, lenteur bureaucratique) dépassent les coûts de transaction évités sur le marché."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Intégration en amont (Upstream Integration) : Acquisition de fournisseurs ou de gisements de matières premières.\n- Intégration en aval (Downstream Integration) : Rachat de distributeurs, ouverture de boutiques exclusives.\n- Intégration complète (Full Integration) : Maîtrise absolue de la chaîne, de la matière première au client final.\n- Quasi-Intégration : Partenariats contractuels exclusifs et rigides sans prise de participation capitalistique (ex: contrats d'agrégation agricole).",
      academicInsight: "La quasi-intégration offre le contrôle de la hiérarchie sans la lourdeur en capital fixe."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Sécurisation totale des approvisionnements en termes de volumes et de prix, contrôle de la qualité de bout en bout, élimination de la marge des intermédiaires, amélioration de la coordination logistique (Just-In-Time parfait), et constitution d'une barrière stratégique majeure bloquant l'arrivée de nouveaux concurrents.",
      academicInsight: "Elle permet également d'éviter les asymétries d'information sur la qualité des composants."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Perte radicale d'agilité stratégique (difficulté à changer de fournisseur en cas d'innovation), explosion des coûts fixes de structure industrielle, risque d'inefficience interne (le fournisseur intégré, assuré d'avoir un débouché captif, ne fait plus d'efforts de compétitivité), et surcoûts bureaucratiques majeurs de coordination.",
      academicInsight: "Risque de faillite par propagation de crise : une crise sur l'aval paralyse instantanément l'amont intégré."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Sécurisation de la supply chain', 'Maîtrise complète de la filière', 'Rachat de son principal distributeur', 'Intégration industrielle'.\nLes indices cachés : Émergence d'une structure en filiales amont/aval, disparition des contrats de sous-traitance au profit de rachat de parts d'entreprises partenaires.\nLes pièges : Ne pas confondre intégration verticale et intégration horizontale (qui consiste à racheter des concurrents opérant au même niveau de la chaîne).",
      academicInsight: "Vérifiez la position des entités acquises sur le schéma classique de la filière de production."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "Le professeur décrit souvent une entreprise agroalimentaire qui décide d'acheter les champs d'agrumes de ses producteurs partenaires pour éviter les fluctuations de prix. La question typique : 'En vous basant sur la théorie des coûts de transaction de Williamson, analysez et discutez la rationalité économique du choix d'internalisation de l'amont agricole par l'entreprise.'",
      academicInsight: "Le professeur évalue votre maîtrise des concepts de spécificité d'actifs, d'opportunisme, et d'asymétrie d'information."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de la réponse d'excellence : 1) Définissez l'intégration verticale amont. 2) Utilisez le cadre de Williamson (coûts de transaction vs coûts d'organisation). 3) Citez les critères clés de la décision : Spécificité des actifs (par exemple géologique ou technique), Fréquence des échanges, Incertitude de prix. 4) Concluez sur la réduction de l'opportunisme et des coûts logistiques d'approche.",
      academicInsight: "N'oubliez pas d'aborder les limites : conversion de coûts variables en coûts fixes et risques bureaucratiques."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Confondre intégration horizontale (fusions entre concurrents, ex: rachat d'une banque par une autre) et intégration verticale (rachat d'un fournisseur ou distributeur). Une autre erreur fréquente est de postuler que l'intégration fait toujours baisser les coûts opérationnels globaux, en ignorant l'impact des frais administratifs internes.",
      academicInsight: "Analysez toujours l'évolution du ratio Coûts fixes / Coûts variables."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "L'intégration s'oppose de manière frontale à l'Externalisation. Elle limite la Diversification conglomérale en mobilisant d'importants capitaux sur une chaîne unique, mais elle est fréquemment utilisée pour appuyer une stratégie de Domination par les coûts.",
      academicInsight: "Elle constitue souvent le socle industriel d'une expansion internationale robuste."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : COSUMAR avec son modèle d'intégration amont (achat des sucreries régionales et quasi-intégration des 80 000 agriculteurs betteraviers).\n- International : Apple intégrant verticalement son design logiciel (iOS) et matériel (puces Apple Silicon, réseau de boutiques Apple Store), tout en externalisant l'assemblage physique.",
      academicInsight: "Le cas Cosumar illustre le modèle d'agrégation d'une filière agricole stratégique nationale."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Retrouvez le Cas COSUMAR et le Cas OCP Group dans le simulateur d'examen. Ces cas d'école modélisent à la perfection les arbitrages complexes liés aux actifs physiques et à la gouvernance verticale.",
      academicInsight: "Le corrigé universitaire met en lumière l'impact des sécheresses sur les chaînes intégrées d'approvisionnement."
    }
  },
  externalisation: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "L'externalisation (ou Outsourcing) est la décision stratégique par laquelle une entreprise confie de manière permanente la réalisation d'une ou plusieurs de ses activités ou fonctions opérationnelles (hors-coeur de métier) à un prestataire de services ou fournisseur spécialisé externe.",
      academicInsight: "C'est l'arbitrage fondamental du 'Faire-Faire' (Buy) par opposition au 'Faire' (Make) de la firme."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour recentrer l'entreprise sur ses compétences distinctives et libérer de la flexibilité financière et opérationnelle. Face à la complexité des mutations technologiques, les entreprises ne peuvent pas être expertes dans tous les domaines techniques (comptabilité, maintenance, informatique).",
      academicInsight: "Elle permet de bénéficier du savoir-faire d'experts dont c'est le coeur de métier."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique repose sur la réduction des coûts fixes de structure et la variabilisation des charges (les dépenses ne sont engagées qu'en fonction de l'utilisation réelle du service). Selon la théorie des ressources de Barney (RBV), l'entreprise externalise les actifs non spécifiques et sans valeur stratégique pour éviter l'asphyxie financière et mobiliser ses fonds propres sur les seules compétences clés productrices de rente.",
      academicInsight: "Elle exploite les économies d'échelle et d'apprentissage du prestataire spécialisé."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "L'externalisation est recommandée lorsque : 1) L'activité en question n'est pas stratégique et ne génère aucun avantage concurrentiel distinctif. 2) Le coût de réalisation interne est supérieur au prix du marché (en raison de l'absence d'économies d'échelle internes). 3) Les technologies de l'activité évoluent si vite qu'elles nécessitent de continuels réinvestissements impossibles à suivre. 4) L'activité connaît de fortes fluctuations saisonnières.",
      academicInsight: "Situation idéale : Activités de support de la chaîne de valeur (sécurité, nettoyage, informatique, paie)."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "N'externalisez jamais : 1) Les compétences clés ou technologiques fondamentales de l'entreprise (par exemple, la recette secrète de Coca-Cola ou l'algorithme de Google). 2) Une activité qui vous lie à un prestataire en situation de monopole (risque d'opportunisme post-contractuel extrême). 3) Une fonction en contact direct et critique avec le client final si la qualité de service ne peut être contrôlée contractuellement.",
      academicInsight: "L'externalisation d'une compétence distinctive conduit à la dépossession du savoir-faire et à la création d'un concurrent futur."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- BPO (Business Process Outsourcing) : Externalisation complète de processus métiers entiers (ex: Gestion de la paie, Relation Client/Call center).\n- Facility Management : Externalisation de la gestion des bâtiments et de la logistique interne.\n- Sous-traitance de capacité : Externaliser la production d'un surplus de demande pour éviter la saturation de l'outil industriel.\n- Franchise : Externaliser la distribution commerciale finale.",
      academicInsight: "Le BPO représente le niveau le plus avancé d'externalisation de fonctions supports."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Variabilisation instantanée des coûts de structure, accès immédiat aux technologies de pointe et à l'expertise d'un spécialiste sans frais de formation, réduction drastique de la taille des effectifs (réduction des conflits sociaux internes), amélioration de la flexibilité opérationnelle pour s'adapter aux cycles économiques.",
      academicInsight: "Elle allège le bilan comptable en réduisant le volume des immobilisations corporelles."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Perte de contrôle opérationnel et fuite potentielle de secrets d'affaires ou d'informations stratégiques, dépendance excessive vis-à-vis d'un prestataire unique (risque de blocage si le sous-traitant fait faillite), coûts de contrôle et de coordination contractuelle élevés (coûts de transaction induits par la gestion du contrat), et dégradation du climat social interne lors des transferts de personnel.",
      academicInsight: "Risque de survenance de 'coûts cachés' (avenants contractuels permanents) annulant les gains de départ."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Faire-faire', 'Sous-traitance de fonctions supports', 'Contrat de services pluriannuel (SLA)', 'Variabilisation des charges'.\nLes indices cachés : Baisse significative de la masse salariale non productive, augmentation des charges externes (services extérieurs) concomitante à une réduction des amortissements industriels.\nLes pièges : Ne pas confondre externalisation stratégique durable et simple recours temporaire à l'intérim ou à un achat spot sur le marché.",
      academicInsight: "Vérifiez si l'accord est régi par des contrats cadres structurés à long terme avec des indicateurs de performance clés (KPI)."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "L'énoncé classique décrit une banque marocaine qui décide de fermer son service informatique interne et de confier sa maintenance à une SSII spécialisée. La question ressemble à : 'Analysez la manœuvre stratégique de la banque. Discutez de sa pertinence en vous appuyant sur la théorie des compétences et évaluez les risques de dépendance induits.'",
      academicInsight: "Le professeur attend une argumentation solide sur la frontière optimale de la firme."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de la réponse d'excellence : 1) Identifiez l'externalisation (BPO informatique). 2) Argumentez via la Resource-Based View (Barney) : l'informatique de commodité n'étant pas une ressource VRIO (Valuable, Rare, Inimitable, Organized), l'externalisation est justifiée. 3) Présentez le contrat d'externalisation comme une structure de gouvernance hybride. 4) Citez les risques (coûts de contrôle contractuel, perte d'autonomie technologique).",
      academicInsight: "Utilisez l'acronyme SLA (Service Level Agreement) pour prouver votre pragmatisme managérial."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Croire que l'externalisation ne comporte aucun coût. Les étudiants négligent souvent les 'coûts de transaction ex-post' (Williamson) liés à la renégociation permanente des contrats, à la rédaction de clauses d'évolution technologique, et au contrôle de la qualité du travail fourni par le prestataire.",
      academicInsight: "Ne qualifiez pas d'externalisation la délocalisation d'une usine propre à l'étranger."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "L'externalisation est l'exact opposé de l'Intégration. Elle est complémentaire du Recentrage (pour se débarrasser des branches cédées) et soutient activement les stratégies de Différenciation (en se focalisant sur le design et en déléguant la production à bas coût).",
      academicInsight: "Elle constitue souvent le levier opérationnel qui permet de limiter l'endettement d'un groupe en croissance."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Maroc Telecom externalisant la gestion opérationnelle et la maintenance technique de ses pylônes télécoms à des TowerCos internationales pour réduire ses charges opérationnelles (Opex).\n- International : Nike externalisant 100% de la production physique de ses chaussures à des sous-traitants en Asie, pour se concentrer uniquement sur le design de produit et le marketing mondial.",
      academicInsight: "Le cas de Nike est l'exemple ultime de l'entreprise virtuelle sans outil industriel propre."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "L'étude de cas d'examen pour l'externalisation est consultable dans l'onglet 'Simulateur d'Examen'. Elle traite de l'externalisation globale du système d'information d'un opérateur de télécommunications.",
      academicInsight: "Le barème officiel valorise l'analyse détaillée des contrats SLA et de la variabilisation du bilan."
    }
  }
};
