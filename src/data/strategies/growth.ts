/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrategyChapter } from "../../types";

export const GROWTH_CHAPTERS: { [strategySlug: string]: { [chapterId: number]: StrategyChapter } } = {
  specialisation: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "La spécialisation consiste pour une entreprise à concentrer l'intégralité de ses ressources physiques, financières et managériales sur un Domaine d'Activité Stratégique (DAS) ou métier unique (parfois appelé DOM - Domaine d'Activité Unique). Contrairement aux conglomérats, l'entreprise refuse de disperser son attention et vise un leadership incontesté sur sa niche ou son marché.",
      academicInsight: "Elle repose sur le concept de 'coeur de métier' (core business) et se mesure par la concentration de la quasi-totalité du Chiffre d'Affaires sur une ligne produit principale."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "La spécialisation existe pour maximiser l'efficience opérationnelle. Sur des marchés hautement compétitifs, les entreprises 'généralistes' souffrent souvent d'un manque de focalisation et de coûts de structure élevés. La spécialisation permet de dresser des barrières à l'entrée par la maîtrise technologique et l'optimisation des ressources.",
      academicInsight: "Elle répond à une exigence d'allocation rationnelle des ressources rares de Penrose."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "Pourquoi certaines entreprises restent-elles spécialisées pendant 100 ans ? Prenez Coca-Cola ou Copag (Jaouda) au Maroc. Elles exploitent la courbe d'expérience (baisse constante du coût unitaire de production à chaque doublement du volume cumulé) et les économies d'échelle (dilution des coûts fixes massifs de marketing et distribution). Les entreprises échouent dans cette voie lorsqu'elles souffrent de 'myopie marketing' (Levitt), ignorant l'obsolescence de leur produit principal sous l'effet de ruptures technologiques.",
      academicInsight: "La logique économique est celle de la domination par la maîtrise d'une compétence distinctive unique (Prahalad & Hamel)."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "Cette stratégie est à privilégier dans les situations suivantes : 1) Le marché principal est en forte croissance avec des barrières technologiques importantes. 2) L'entreprise possède un avantage technologique ou un brevet protégeant son coeur de métier. 3) Le marché exige une forte intensité de capital en recherche ou en marketing, interdisant tout investissement périphérique. 4) En phase de démarrage d'une PME/Startup.",
      academicInsight: "Situation idéale : Croissance externe possible sur le même segment géographique ou par élargissement géographique."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "Ne choisissez jamais la spécialisation quand : 1) Le marché de référence est saturé, en déclin ou sujet à une disruption imminente (ex: pellicule photo argentique). 2) Le pouvoir de négociation des distributeurs ou des clients est tel qu'il écrase les marges de l'acteur unique. 3) Les barrières à la sortie du secteur sont nulles, favorisant l'arrivée massive de nouveaux entrants low-cost.",
      academicInsight: "Le piège de la spécialisation est l'absence de plan de repli financier (vulnérabilité extrême au risque systémique)."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Spécialisation géographique : Concentrer son activité sur une région spécifique.\n- Spécialisation par segment de clientèle : S'adresser exclusivement à un type d'acheteur (ex: B2B exclusif).\n- Spécialisation de gamme : Se concentrer sur un produit unique à forte technicité.\n- Spécialisation technologique : Vendre une brique technologique clé intégrée par d'autres.",
      academicInsight: "Chaque variante déplace la frontière du Domaine d'Activité Stratégique."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Économiquement, elle engendre une productivité maximale. La concentration de l'apprentissage réduit le taux de rebuts, accélère les délais de livraison et maximise le pouvoir de négociation de l'entreprise face aux fournisseurs du secteur par la centralisation des achats. Elle permet d'obtenir un statut de leader de référence ('Top of Mind').",
      academicInsight: "La rentabilité des capitaux investis (ROCE) est généralement supérieure à celle des conglomérats en phase de croissance."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque majeur est stratégique : l'entreprise met tous ses œufs dans le même panier. Une variation soudaine des goûts des consommateurs, une nouvelle réglementation ou une matière première de substitution peut anéantir l'entreprise en quelques mois. Elle crée également une rigidité organisationnelle face au changement.",
      academicInsight: "Le risque financier se traduit par une volatilité du cours de bourse indexée à 100% sur un seul secteur."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés typiques : 'Leader incontesté du segment', 'Focalisation de l'outil industriel', 'Désengagement des activités annexes'.\nLes indices cachés : Part de Chiffre d'Affaires sectoriel supérieur à 90%, Capex (dépenses d'investissement) orienté exclusivement vers l'outil de production principal.\nLes pièges : Ne pas la confondre avec la Concentration (Focalisation) qui vise une niche étroite délaissée ; la spécialisation peut s'adresser à un très large marché public.",
      academicInsight: "Observez le portefeuille d'activités dans le tableau de segmentation stratégique de l'énoncé."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "Le professeur utilise souvent un texte décrivant une entreprise qui a refusé d'investir dans d'autres activités et a préféré moderniser son usine historique. La question ressemble à : 'Analysez le choix de croissance de l'entreprise X. En quoi ses investissements récents traduisent-ils une volonté d'exploiter la courbe d'expérience ? Répondez à l'aide des théories économiques appropriées.'",
      academicInsight: "Le professeur cherche à valider votre compréhension de l'effet d'apprentissage et des économies d'échelle."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Pour obtenir 20/20, formulez votre réponse ainsi : 1) Définissez la spécialisation (DOM unique). 2) Citez les faits du texte (part du CA ou Capex ciblé). 3) Appliquez la théorie économique : mentionnez la Courbe d'Expérience de Boston Consulting Group (BCG) et les Économies d'Échelle. 4) Concluez sur l'avantage concurrentiel défendable (barrières à l'entrée par les coûts ou la technologie).",
      academicInsight: "Utilisez le terme 'Maîtrise d'une compétence clé' (Core Competence) de Prahalad & Hamel."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "La confusion absolue entre Spécialisation et Focalisation (Niche) : la spécialisation s'attaque à la masse d'un marché complet, la focalisation se restreint à un sous-segment. Autre erreur : croire que l'exportation ou l'internationalisation exclut la spécialisation (on peut exporter un produit unique mondialement).",
      academicInsight: "Évitez d'écrire que l'entreprise se diversifie dès qu'elle lance une variante de son produit principal."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "La spécialisation s'oppose radicalement à la Diversification. Elle est complémentaire de l'Internationalisation (pour élargir son marché) et peut s'allier à l'Externalisation des activités secondaires (Ressources Humaines, Comptabilité) pour préserver le focus managérial.",
      academicInsight: "Elle est également la cible privilégiée de l'Intégration verticale amont ou aval pour protéger ses maillons clés."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Copag (coopérative laitière, marque Jaouda), hautement spécialisée dans la valorisation du lait et dérivés, s'appuyant sur un réseau d'éleveurs concentré.\n- International : Porsche pendant des décennies s'est spécialisé sur les voitures de sport haute performance (avant sa diversification récente en SUV).",
      academicInsight: "Copag illustre la spécialisation industrielle nationale par excellence."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Consultez l'onglet 'Simulateur d'Examen' pour travailler sur le Cas COSUMAR ou le Cas Renault-Tanger. Le cas typique de la spécialisation y est détaillé avec des questions analytiques de niveau universitaire et un barème de correction rigoureux.",
      academicInsight: "La correction type montre comment structurer l'analyse d'un champion sectoriel à l'épreuve des mutations de marché."
    }
  },
  diversification: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "La diversification consiste pour une entreprise à s'engager dans de nouveaux Domaines d'Activité Stratégique (DAS) distincts de son métier historique. Elle implique l'acquisition de nouvelles compétences techniques, commerciales et organisationnelles, modifiant profondément le profil de risque et la structure de l'entreprise.",
      academicInsight: "Elle correspond à l'entrée sur un couple produit/marché entièrement nouveau selon la matrice d'Ansoff."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "La diversification répond à une logique de survie à long terme et d'optimisation financière. Elle permet d'allouer les excédents de trésorerie générés par des activités matures (vaches à lait du BCG) vers des secteurs d'avenir (vedettes ou dilemmes) et de diluer le risque systémique.",
      academicInsight: "Elle est modélisée par la théorie du portefeuille d'activités (conception financière de l'entreprise)."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "Pourquoi certaines entreprises se diversifient-elles avec succès alors que d'autres échouent ? La réussite repose sur les 'synergies de ressources' (Penrose) : la capacité à partager des actifs physiques ou intangibles (marque, brevets, canaux de distribution) entre activités. Les échecs s'expliquent par les coûts d'agence, la perte de contrôle managérial et le 'conglomerate discount' (la valeur de la somme des branches est inférieure à la valeur de l'entreprise si elles étaient indépendantes).",
      academicInsight: "La logique économique oscille entre valorisation de synergies (diversification liée) et arbitrage financier de portefeuille (diversification conglomérale)."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "La diversification s'impose lorsque : 1) Le marché historique est en déclin irréversible ou saturé. 2) L'entreprise dispose de compétences technologiques transférables à d'autres secteurs. 3) Des synergies de coûts ou d'image de marque importantes sont identifiées. 4) L'entreprise souhaite sécuriser des ressources ou des matières premières complémentaires.",
      academicInsight: "C'est la stratégie de redéploiement par excellence des grands groupes à forte assise financière."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À proscrire absolument si : 1) Le coeur de métier historique de l'entreprise est en danger et requiert d'importants réinvestissements d'urgence. 2) L'entreprise ne possède aucune compétence commune transférable vers le nouveau secteur ciblé (risque de diversification conglomérale à l'aveugle). 3) Les barrières à l'entrée du marché ciblé sont trop hautes et coûteuses à franchir.",
      academicInsight: "La diversification 'de panique' pour masquer de mauvaises performances opérationnelles conduit presque toujours à la faillite."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Diversification Liée (ou concentrique) : Les nouvelles activités présentent des points communs technologiques ou commerciaux avec l'activité d'origine.\n- Diversification Conglomérale (ou non liée) : Entrée sur des secteurs totalement déconnectés du métier historique (logique purement financière, ex: Ynna Holding au Maroc).\n- Diversification Horizontale : Proposer de nouveaux produits à la même clientèle.",
      academicInsight: "La diversification liée génère des synergies opérationnelles ; la conglomérale répartit les risques financiers."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Elle permet une répartition optimale des risques conjoncturels, une stabilisation des flux de trésorerie (les cycles de croissance des différents DAS se compensant), et favorise l'innovation croisée (fertilisation croisée des compétences technologiques). Elle offre également d'importants leviers d'économies de champ (scope economies).",
      academicInsight: "Elle valorise les ressources excédentaires (humaines ou financières) non utilisables sur le marché d'origine."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque majeur est la dispersion des forces ('destruction de valeur'). Gérer des métiers trop divers augmente exponentiellement la complexité organisationnelle, crée des conflits politiques internes pour l'allocation des budgets et peut flouter l'image de marque auprès du public.",
      academicInsight: "Risque de perte d'efficacité opérationnelle par surcharge d'information managériale (théorie de la rationalité limitée)."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Nouveau relais de croissance', 'Syllabus d'activités hétérogènes', 'Synergies de groupe', 'Holding'.\nLes indices cachés : Une segmentation stratégique révélant plusieurs DAS sans liens opérationnels évidents, des acquisitions d'entreprises opérant dans des secteurs connexes ou éloignés.\nLes pièges : Ne pas confondre la diversification avec le lancement d'une simple extension de gamme (qui reste dans la spécialisation).",
      academicInsight: "Cherchez si les nouveaux produits requièrent des technologies ou des canaux de vente fondamentalement distincts."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "Le professeur présente souvent un groupe qui s'est développé par rachat d'entreprises dans l'immobilier, l'agroalimentaire et la chimie. La question typique est : 'Qualifiez le type de diversification mené par ce groupe. À l'aide de la théorie des ressources, discutez des chances de réussite de cette expansion par rapport à une diversification liée.'",
      academicInsight: "L'accent est mis sur l'analyse de la cohérence stratégique et le transfert de compétences."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Votre copie doit comporter : 1) La distinction rigoureuse entre diversification liée (synergies de ressources/marchés) et non liée (conglomérat). 2) La référence à Edith Penrose (théorie de la croissance de la firme fondée sur l'utilisation des ressources excédentaires). 3) Une analyse critique des risques de perte de focus et des surcoûts de contrôle (théorie de l'agence).",
      academicInsight: "Utilisez le terme d'érosion de valeur ou 'conglomerate discount' pour faire la différence."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Considérer toute diversification comme conglomérale. Les étudiants oublient que la diversification liée (ex: OCP dans la chimie des engrais à partir de la roche) est une forme extrêmement cohérente et fréquente de croissance. Ne pas mentionner les barrières à l'entrée du marché ciblé est également un oubli classique.",
      academicInsight: "Ne pas confondre diversification des produits et diversification géographique (qui est de l'internationalisation)."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "La diversification s'oppose à la Spécialisation et mène fréquemment à moyen terme vers une stratégie de Recentrage (lorsque la dispersion a ruiné la rentabilité globale). Elle utilise souvent des alliances stratégiques ou des joint-ventures pour réduire le coût d'accès à de nouveaux métiers.",
      academicInsight: "Elle se nourrit souvent de l'internationalisation pour asseoir ses nouvelles activités à l'échelle mondiale."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Ynna Holding (Chaabi Group), diversifié de façon conglomérale historique dans le BTP, la grande distribution (Aswak Assalam), l'hôtellerie (Ryad Mogador), et l'industrie (Gharb Papier).\n- International : Virgin Group (aviation, musique, télécoms, finance).",
      academicInsight: "Ynna Holding est l'exemple d'école marocain de diversification conglomérale réussie par opportunités de marché."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Accédez au 'Simulateur d'Examen' pour analyser le Cas complet du Groupe OCP ou de Ynna Holding. Ces études de cas modélisent de manière exhaustive les problématiques de gestion de portefeuille multi-DAS complexes.",
      academicInsight: "L'analyse des flux de trésorerie croisés entre branches d'activité y est particulièrement décortiquée."
    }
  },
  recentrage: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "Le recentrage est une décision de restructuration stratégique par laquelle une entreprise décide d'abandonner un ou plusieurs de ses Domaines d'Activité Stratégique (DAS) secondaires pour reconcentrer l'ensemble de ses efforts, ressources et compétences sur son 'coeur de métier' d'origine ou l'activité la plus créatrice de valeur.",
      academicInsight: "Il s'agit d'une opération de désinvestissement ou de dé-diversification volontaire."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour corriger les excès des stratégies de diversification conglomérale non maîtrisées. Lorsque la dispersion a détruit les synergies et fait plonger la rentabilité, le recentrage élimine les foyers de pertes, réduit la complexité hiérarchique et redonne de la clarté stratégique aux actionnaires et aux marchés financiers.",
      academicInsight: "Elle répond à la crise de contrôle organisationnel théorisée par Greiner."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "Pourquoi certaines entreprises réussissent-elles leur recentrage tandis que d'autres s'effondrent ? La réussite économique s'explique par la réduction des coûts de coordination interne (coûts de transaction internes/hiérarchiques) et l'élimination du 'conglomerate discount'. La focalisation des capitaux sur l'actif le plus performant restaure les marges. L'échec survient lorsque l'entreprise se recentre sur un métier historique lui-même obsolète ou structurellement déficitaire.",
      academicInsight: "Le recentrage libère une trésorerie immédiate (produits de cession) pour désendetter le groupe et financer la R&D du coeur de métier."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "Le recentrage est indispensable lorsque : 1) La rentabilité globale s'effondre en raison de la dispersion des branches secondaires. 2) Les coûts d'agence et de contrôle du conglomérat deviennent prohibitifs. 3) Le groupe fait face à une crise de liquidités majeure ou à une menace d'OPA hostile. 4) Le coeur de métier exige d'immenses investissements que le groupe ne peut financer en raison de sa dispersion.",
      academicInsight: "C'est l'option privilégiée lors des phases de retournement (turnaround) industriel."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À éviter si : 1) L'activité 'coeur de métier' historique n'a aucun avenir technologique ou économique (se recentrer dessus équivaut à un suicide industriel). 2) Les barrières à la sortie (coûts de licenciement, démantèlement industriel, pénalités contractuelles) pour les branches secondaires sont supérieures à la valeur des cessions potentielles.",
      academicInsight: "Ne pas l'utiliser comme une simple réaction de panique court-termiste imposée par des actionnaires activistes."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Recentrage par Cession d'Actifs : Vente pure et simple d'une filiale à un tiers ou à un concurrent.\n- Recentrage par Spin-off : Séparation d'une filiale qui devient une entité cotée indépendante, les actionnaires recevant des actions de la nouvelle entité.\n- Recentrage par Management Buy-Out (MBO) : Vente de l'activité secondaire à ses propres cadres.",
      academicInsight: "Le choix de la variante dépend du besoin de cash immédiat et de la valorisation de la filiale cédée."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Restauration immédiate des marges opérationnelles par élimination des foyers déficitaires, forte rentrée de liquidités (cash issu des cessions), clarification de l'identité de l'entreprise auprès des investisseurs (appréciation du cours de bourse), et réduction drastique de la charge mentale managériale.",
      academicInsight: "Il permet de recréer de la valeur partenariale en alignant de nouveau les intérêts des dirigeants et des actionnaires."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque majeur est de réduire la taille critique du groupe, le rendant plus vulnérable à des prédateurs. De plus, l'abandon d'activités complémentaires peut détruire des synergies de partage (ex: canaux de vente partagés), et l'entreprise se prive de sources de revenus contracycliques en cas de crise sur son unique DAS restant.",
      academicInsight: "Risque social lourd (licenciements, fermeture de sites) pouvant dégrader la réputation de l'entreprise."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Focalisation sur le core-business', 'Vente d'actifs non stratégiques', 'Désendettement', 'Restructuration du portefeuille'.\nLes indices cachés : Diminution du nombre de filiales, forte augmentation de la trésorerie nette coïncidant avec une baisse du Chiffre d'Affaires global, recentrage du Capex sur un segment unique.\nLes pièges : Ne pas confondre recentrage et spécialisation d'origine : le recentrage intervient *après* une phase de diversification.",
      academicInsight: "Analysez si la cession d'actifs s'accompagne d'un réinvestissement massif sur l'activité restante."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "Le professeur présente l'énoncé d'un groupe en détresse financière suite au rachat d'activités trop diverses. La question est : 'Expliquez comment la stratégie de restructuration envisagée par le conseil d'administration vise à restaurer l'avantage concurrentiel du groupe. Justifiez la pertinence du concept de coeur de métier dans ce cas.'",
      academicInsight: "L'évaluation porte sur la capacité à modéliser la création de valeur par réduction des coûts d'agence."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Pour exceller : 1) Expliquez que le recentrage est la réponse économique aux limites organisationnelles de la diversification conglomérale. 2) Citez la théorie des coûts de transaction (Williamson) : l'internalisation d'activités trop diverses génère des surcoûts de gestion internes supérieurs aux gains. 3) Expliquez l'effet de signal positif envoyé aux marchés financiers (fin du conglomérat flou).",
      academicInsight: "Citez Constantinos Markides sur les limites optimales de la diversification de la firme."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Croire que le recentrage est une stratégie défensive d'échec : c'est au contraire une manœuvre de rationalisation proactive extrêmement puissante pour libérer du capital. Une autre erreur est d'oublier d'évaluer la santé financière du DAS sur lequel l'entreprise se recentre.",
      academicInsight: "Ne confondez pas recentrage opérationnel (fermeture de lignes) et recentrage stratégique (cession de DAS entiers)."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "Le recentrage est le mouvement inverse de la Diversification. Il utilise souvent l'Externalisation pour se débarrasser des maillons non stratégiques de la chaîne de valeur restante, et sert de base saine pour relancer ultérieurement une Internationalisation focalisée.",
      academicInsight: "Il s'accompagne souvent d'alliances stratégiques pour déléguer les activités abandonnées sans perdre totalement l'accès aux marchés connexes."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : BMCE Bank of Africa ou d'autres grands holdings marocains cédant leurs filiales hôtelières ou de services informatiques non critiques pour renforcer leurs fonds propres bancaires réglementaires (ratio Bâle III).\n- International : Nokia vendant sa division téléphones portables à Microsoft pour se recentrer exclusivement sur les infrastructures de réseaux télécoms (5G).",
      academicInsight: "Le recentrage bancaire marocain illustre parfaitement l'exigence de conformité et d'allocation de fonds propres."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "La grande étude de cas d'examen pour le recentrage est disponible dans le module 'Simulateur d'Examen'. Elle traite de la restructuration d'un holding industriel fictif inspiré de situations vécues à Casablanca.",
      academicInsight: "Le corrigé type met l'accent sur les calculs d'EBITDA par branche avant et après restructuration."
    }
  }
};
