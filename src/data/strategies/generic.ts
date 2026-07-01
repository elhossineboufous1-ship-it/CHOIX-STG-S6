/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrategyChapter } from "../../types";

export const GENERIC_CHAPTERS: { [strategySlug: string]: { [chapterId: number]: StrategyChapter } } = {
  differenciation: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "La différenciation consiste pour une entreprise à donner à son offre des caractéristiques uniques, perçues comme telles par le marché, de manière à se distinguer nettement de ses concurrents directs. Cette singularité permet d'échapper à la seule concurrence par les prix en justifiant l'application d'un prix de vente supérieur ('price premium').",
      academicInsight: "Elle déplace le terrain d'affrontement concurrentiel du coût vers la valeur perçue par l'acheteur."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "La différenciation existe pour briser l'homogénéité des marchés. Sur un marché standardisé (commodités), la seule variable d'achat est le prix, ce qui conduit à une guerre des prix destructrice. En créant de la singularité, l'entreprise s'isole de la pression directe des prix et fidélise fortement son public cible.",
      academicInsight: "Elle permet de se créer une situation de monopole psychologique ou monopolistique temporaire."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique de la différenciation repose sur la création d'un surplus de valeur perçue supérieur au surcoût nécessaire pour produire cette différence. Si le client accepte de payer un supplément (price premium) supérieur au coût marginal de recherche, design ou marketing engagé, l'entreprise accroît son excédent brut d'exploitation. Elle échoue si le surcoût de production de la différence excède la disposition à payer du consommateur.",
      academicInsight: "Elle s'appuie sur la théorie de l'avantage concurrentiel par la valeur de Michael Porter."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "La différenciation est optimale quand : 1) La clientèle manifeste des besoins hétérogènes que le produit standard ne satisfait pas. 2) L'entreprise possède des compétences d'innovation, de design ou de marketing hors pair. 3) La marque bénéficie déjà d'un capital de réputation important. 4) La structure de coûts de l'entreprise ne lui permet pas de rivaliser en termes de prix bas avec les leaders du marché.",
      academicInsight: "Situation idéale : Marché sensible à l'image, au statut social, ou aux performances techniques."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À éviter impérativement si : 1) Les clients ont une sensibilité au prix extrême (marché en récession ou commodité pure), rendant tout premium inacceptable. 2) La caractéristique différenciante est triviale et facile à imiter sans coût par les concurrents low-cost. 3) L'écart de prix entre le produit standardisé et le produit différencié devient trop abyssal (phénomène de renoncement).",
      academicInsight: "L'erreur classique est de confondre la différenciation avec un surcoût inutile non valorisé par le client."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Différenciation par le haut (Sophistication) : Proposer une offre de qualité supérieure avec un prix élevé (ex: Apple, Mercedes).\n- Différenciation par le bas (Épuration) : Proposer une offre simplifiée dépouillée du superflu à un prix nettement inférieur (ex: Dacia, EasyJet).\n- Différenciation Horizontale : Basée sur la variété des goûts (ex: couleurs, parfums) à prix identique.\n- Différenciation Verticale : Basée sur la qualité objectivement mesurable.",
      academicInsight: "La différenciation par le bas (épuration) est l'essence même des stratégies de low-cost."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Possibilité de fixer ses propres prix (Price Maker), fidélité de clientèle très forte (fortes barrières psychologiques au changement), réduction du pouvoir de négociation des clients qui n'ont pas d'alternative équivalente, et protection efficace contre les produits de substitution par l'attachement à la marque.",
      academicInsight: "Les marges nettes unitaires dégagées sont généralement les plus élevées du secteur."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque de 'banalisation' (le marché s'habitue à la différence et la considère comme la norme standard), l'imitation ou contrefaçon rapide par des concurrents, la vulnérabilité aux crises économiques réduisant le pouvoir d'achat des clients premium, et la déconnexion technologique si la R&D interne s'isole des besoins réels.",
      academicInsight: "Le risque majeur est la sur-différenciation (le client refuse de payer pour des options jugées inutiles)."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Offre exclusive', 'Design breveté', 'Image de marque prestigieuse', 'Service client personnalisé', 'Recherche esthétique'.\nLes indices cachés : Marges brutes élevées, budget marketing/publicité représentant un fort pourcentage du chiffre d'affaires, ratio R&D/CA important.\nLes pièges : Ne pas supposer qu'une différenciation implique un produit de luxe : elle s'applique à tous les types de produits (ex: un légume bio différencié par son emballage).",
      academicInsight: "Cherchez la justification du prix de vente par rapport à la moyenne du secteur."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "Le cas classique présente un hôtel de charme ou un produit innovant vendu 40% plus cher que la concurrence. La question : 'Qualifiez le positionnement concurrentiel choisi par l'entreprise Y. Expliquez comment elle parvient à justifier son prix premium et analysez la viabilité de ce positionnement face aux risques d'imitation.'",
      academicInsight: "Le professeur évalue votre compréhension de la valeur perçue et de l'inimitation (critère I de l'outil VRIO)."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Plan de copie idéal : 1) Définissez la différenciation (sophistication ou épuration selon le texte). 2) Identifiez les leviers de différenciation du cas (R&D, marketing, service). 3) Citez Michael Porter sur l'avantage concurrentiel fondé sur la valeur perçue. 4) Analysez la viabilité : démontrez que le premium tarifaire couvre largement les surcoûts d'unicité, garantissant une sur-rentabilité.",
      academicInsight: "Soulignez que la différenciation crée une barrière à l'entrée par la fidélité à la marque (Brand Loyalty)."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Affirmer qu'une entreprise se différencie simplement parce qu'elle fait de la publicité. La différenciation doit toucher l'essence de l'offre (le produit ou l'expérience d'achat). Autre erreur : penser que la différenciation exclut la maîtrise des coûts opérationnels (même différenciée, l'entreprise doit traquer le gaspillage).",
      academicInsight: "Ne confondez pas différenciation et focalisation (qui restreint la cible de clientèle)."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "La différenciation s'oppose à la Domination par les coûts. Elle s'associe idéalement avec l'Externalisation des activités standardisées de support pour préserver ses capitaux sur les maillons créateurs de valeur (design, marketing). Elle peut déboucher sur une Internationalisation de niche.",
      academicInsight: "Elle constitue une barrière de protection contre les vagues de délocalisation low-cost."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Le palace historique 'La Mamounia' à Marrakech, différencié mondialement par son excellence architecturale, son service sur-mesure et sa réputation historique, justifiant des nuitées haut de gamme.\n- International : Apple (iPhone différencié par son système d'exploitation fermé iOS, son design épuré, son image statutaire).",
      academicInsight: "La Mamounia illustre le modèle d'excellence de la différenciation-sophistication hôtelière nationale."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Examinez les cas d'école dans l'onglet 'Simulateur d'Examen' pour appréhender les mécaniques financières et stratégiques de la différenciation de service.",
      academicInsight: "L'analyse montre l'élasticité de la demande par rapport au prix de l'offre différenciée."
    }
  },
  domination_couts: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "La domination globale par les coûts consiste pour une entreprise à réduire de façon systématique ses coûts de conception, de production, de logistique et de commercialisation sur un marché large pour atteindre les coûts les plus bas de son secteur, lui permettant d'afficher des tarifs agressifs tout en préservant sa rentabilité.",
      academicInsight: "Il s'agit d'une quête obsessionnelle de l'efficience productive globale."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour capter la clientèle de masse extrêmement sensible aux prix et s'assurer un volume de vente colossal nécessaire pour rentabiliser les actifs industriels lourds. Sur des marchés matures où le produit est banalisé (commodités), la domination par les coûts est la seule garantie de survie.",
      academicInsight: "Elle permet d'éliminer les concurrents marginaux moins efficients lors des guerres des prix."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique est sous-tendue par deux phénomènes mathématiques et industriels : 1) Les économies d'échelle (diminution du coût fixe unitaire par l'augmentation des volumes de production). 2) La Courbe d'Expérience (diminution du coût variable unitaire grâce au savoir-faire accumulé et aux gains d'apprentissage, estimée par le BCG entre 15 et 25% à chaque doublement du volume cumulé). Le leader-coût capte ainsi une marge brute supérieure même lorsqu'il vend au prix le plus bas du marché.",
      academicInsight: "Le profit réside dans le volume et la standardisation extrême des opérations."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "La domination par les coûts est impérative si : 1) Le produit est standardisé (commodité) et les consommateurs achètent uniquement sur le critère du prix bas. 2) Les barrières à l'entrée du secteur sont faibles, favorisant les rivaux low-cost. 3) L'entreprise dispose d'une taille critique lui permettant de négocier des remises d'échelle massives avec ses fournisseurs.",
      academicInsight: "Situation idéale : Marché de masse homogène à forte élasticité-prix de la demande."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À proscrire absolument lorsque : 1) Le marché valorise l'image de marque, le statut ou la technologie personnalisée (ex: luxe, haute couture). 2) L'entreprise est une PME de petite taille incapable d'atteindre la masse critique industrielle (elle serait écrasée par les géants). 3) Les ruptures technologiques modifient le processus de fabrication, annulant instantanément l'effet d'apprentissage historique.",
      academicInsight: "Le piège ultime est de pratiquer des prix bas sans posséder les coûts bas réels (suicide financier)."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Domination par les coûts pure : Réduction globale de tous les maillons opérationnels sans dégrader la qualité standard.\n- Stratégie de prix bas (Low-Cost / Épuration) : Supprimer les options superflues (offres no-frills) pour abaisser radicalement le prix facial de vente (ex: Ryanair).\n- Redéfinition du modèle d'affaires : Automatisation intégrale éliminant la main d'œuvre.",
      academicInsight: "Le low-cost est la variante visible côté client de la domination par les coûts côté usine."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Résilience maximale lors des récessions économiques, capacité à dicter les prix du marché, barrière à l'entrée quasi-infranchissable pour les petits concurrents, et forte protection face au pouvoir de négociation des clients et des fournisseurs.",
      academicInsight: "Elle génère d'importants excédents de trésorerie de masse lorsque les volumes sont atteints."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "L'imitation technologique rapide des méthodes de production par les concurrents, la vulnérabilité aux ruptures de processus (qui rendent l'apprentissage obsolète), la dégradation de l'image de marque perçue comme 'cheap' ou de mauvaise qualité, et le risque d'inflation des intrants non contrôlables.",
      academicInsight: "Risque de guerre des prix destructive (guerre d'usure) où toutes les marges sectorielles s'effondrent."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Standardisation des composants', 'Chasse au gaspillage', 'Amortissement des coûts fixes', 'Économies d'échelle', 'Processus de masse'.\nLes indices cachés : Marges nettes unitaires très faibles compensées par des rotations de stocks ultra-rapides, Capex massif dans des usines géantes automatisées, faible budget R&D appliqué uniquement aux procédés (process R&D).\nLes pièges : Ne pas imaginer qu'un leader-coût vend forcément à perte. Ses prix bas cachent des coûts de fabrication encore plus bas.",
      academicInsight: "Observez le taux d'utilisation des capacités de production décrit dans le cas."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "Le cas présente une usine ultra-moderne fabriquant des millions de pièces identiques en flux tendu. La question classique : 'Analysez la source de l'avantage concurrentiel de l'entreprise Z. En quoi l'évolution de ses coûts de production valide-t-elle l'hypothèse de la courbe d'expérience de Boston Consulting Group ?'",
      academicInsight: "Le professeur attend une démonstration mathématique et théorique du lien entre volume cumulé et coût unitaire."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de copie d'excellence : 1) Définissez la domination par les coûts. 2) Citez les inducteurs de coûts du texte (automatisation, volumes). 3) Expliquez les économies d'échelle (réduction des coûts fixes unitaires) et distinguez-les clairement de l'effet d'apprentissage (réduction des coûts variables unitaires). 4) Alertez sur les risques d'imitation et de rigidité organisationnelle.",
      academicInsight: "Utilisez le concept de 'coût d'opportunité des processus' pour enrichir votre réponse."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Confondre baisse des prix et baisse des coûts. Une baisse des prix est une décision commerciale (politique tarifaire) ; la baisse des coûts est une réalité industrielle (maîtrise productive). Un autre impair est d'omettre la notion de standard de qualité minimale requis par le marché (le low-cost doit rester acceptable).",
      academicInsight: "Ne confondez pas non plus économies d'échelle (volume) et économies de champ (diversification)."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "La domination par les coûts s'oppose formellement à la Différenciation. Elle exige fréquemment une stratégie d'Intégration verticale amont pour sécuriser ses intrants à bas coût (ex: Cosumar) et se marie idéalement avec la Localisation dans des pays à faible coût salarial (ex: Renault Tanger).",
      academicInsight: "Elle utilise les alliances pour mutualiser les coûts fixes de recherche et développement amont."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Renault Melloussa (Tanger), produisant la gamme Dacia (Dacia Sandero, Logan) à des coûts de revient mondiaux imbattables grâce à l'écosystème local et la logistique directe du port Tanger Med.\n- International : Air Arabia Maroc ou Ryanair (modèle ultra low-cost fondé sur l'homogénéité de flotte, rotations ultra-rapides, et facturation d'options).",
      academicInsight: "Renault Tanger Melloussa incarne la domination par les coûts mondiale opérée depuis le territoire national."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Rendez-vous dans l'onglet 'Simulateur d'Examen' pour travailler sur le Cas complet Renault Tanger Melloussa. Ce cas illustre de manière spectaculaire l'optimisation extrême des coûts de logistique et d'assemblage.",
      academicInsight: "Le barème officiel de correction insiste sur l'impact de l'écosystème local d'équipementiers (taux d'intégration)."
    }
  },
  concentration: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "La concentration (ou Focalisation / Stratégie de Niche) consiste pour une entreprise à limiter délibérément son champ d'action concurrentiel à un sous-segment de clientèle étroit, un groupe d'acheteurs très spécifique ou une zone géographique isolée délaissée par les grands concurrents généralistes, afin d'y concevoir une offre sur-mesure d'une pertinence absolue.",
      academicInsight: "C'est l'application des stratégies de Porter sur un espace de marché extrêmement circonscrit."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour permettre aux petites et moyennes entreprises (PME) de survivre et prospérer face aux géants industriels. Ne disposant ni des capitaux pour mener des économies d'échelle, ni des réseaux pour diffuser une différenciation globale, la PME se réfugie dans une niche où les géants ne peuvent ou ne veulent pas s'adapter en raison de la trop faible taille du segment.",
      academicInsight: "Elle exploite le principe d'interstitiel de marché (les trous de la raquette concurrentielle)."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique de la focalisation repose sur l'hyper-spécificité. En concevant un produit parfaitement aligné avec les besoins uniques d'une petite cible, l'entreprise élimine les compromis que doivent faire les offres de masse. Elle peut ainsi pratiquer des marges unitaires extrêmement fortes (dans le cas de la focalisation-différenciation) ou éliminer tous les coûts superflus pour s'imposer par le prix bas (focalisation-coût).",
      academicInsight: "Elle repose sur la minimisation des coûts de prospection et la maximisation de l'efficience de niche."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "La concentration est idéale si : 1) Les ressources financières, humaines et productives de l'entreprise sont insuffisantes pour couvrir un marché large. 2) Le segment ciblé présente des exigences techniques ou culturelles si particulières que les généralistes ne peuvent pas l'adresser sans déstabiliser leur modèle. 3) Le marché global comprend des dizaines de niches délaissées.",
      academicInsight: "Situation idéale : Un segment de marché trop petit pour intéresser les leaders mais assez grand pour faire vivre une PME spécialisée."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "Ne choisissez pas cette stratégie si : 1) Les frontières de la niche s'estompent sous l'effet de l'uniformisation des comportements d'achat (les besoins de la niche se rapprochent de ceux du grand public). 2) La niche est si étroite qu'elle ne permet pas de couvrir les coûts fixes incompressibles de structure de l'entreprise. 3) Les grands concurrents généralistes décident de sous-segmenter leur offre de masse.",
      academicInsight: "Le piège de la focalisation est l'asphyxie financière par manque de volume critique de demande."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Focalisation-Différenciation (Niche Premium) : Offrir un produit de très haute technicité ou de luxe absolu à une clientèle aisée ou experte (ex: Ferrari, cabinets de conseil hyper-spécialisés).\n- Focalisation-Coût (Niche Low-Cost) : Proposer une offre ultra-économique dépouillée à un micro-segment spécifique (ex: micro-crédit rural).",
      academicInsight: "Le choix de la variante dépend des compétences fondamentales possédées par la PME."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Évitement total de la concurrence directe avec les géants du secteur, marge unitaire potentiellement astronomique par la rareté du savoir-faire, coût marketing minimal par la concentration de la cible (bouche-à-oreille et réputation sectorielle), et excellente connaissance client permettant d'anticiper toutes les évolutions.",
      academicInsight: "Elle permet d'obtenir une quasi-situation de monopole protégé sur un micro-territoire stratégique."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque d'asphyxie ou de saturation rapide de la niche, l'attraction involontaire de géants généralistes si la niche s'avère extrêmement rentable, l'obsolescence soudaine du besoin hyper-spécifique du client, et la difficulté de croissance à long terme en raison des limites géographiques ou volumétriques du segment.",
      academicInsight: "Risque de 'sur-spécialisation' déconnectant l'entreprise des réalités économiques globales."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Micro-segmentation', 'Niche étroite', 'Clientèle exclusive', 'Savoir-faire artisanal rare', 'Zone géographique restreinte'.\nLes indices cachés : Une entreprise de taille réduite affichant des niveaux de profitabilité insolents, un portefeuille produit composé d'une seule référence ultra-spécifique, aucun budget publicitaire grand public.\nLes pièges : Ne pas qualifier de focalisation une spécialisation de masse (ex: Coca-Cola est spécialisé sur les boissons gazeuses mais cible le monde entier, ce n'est pas une focalisation).",
      academicInsight: "La distinction essentielle réside dans la taille de la cible de clientèle visée par rapport à l'univers concurrentiel."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "L'énoncé décrit une petite herboristerie marocaine traditionnelle ou un artisan fabriquant des pièces uniques d'art de table exportées à New York. La question typique : 'Identifiez et caractérisez le positionnement concurrentiel de l'entreprise. En quoi sa taille constitue-t-elle paradoxalement un avantage stratégique pour s'imposer sur ce segment ? Répondez en mobilisant le cadre théorique de Porter.'",
      academicInsight: "Le professeur évalue votre capacité à justifier la viabilité économique d'un modèle sans économies d'échelle."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de copie d'excellence : 1) Définissez la focalisation de Porter (et spécifiez s'il s'agit d'une focalisation-coût ou focalisation-différenciation). 2) Démontrez par les faits du texte que la cible visée est ultra-restreinte. 3) Argumentez en montrant que l'hyper-spécificité de l'offre neutralise le pouvoir de négociation des clients. 4) Analysez la pérennité de la niche face aux risques de sous-segmentation par les leaders.",
      academicInsight: "Utilisez l'expression 'Rente de niche' pour asseoir la crédibilité académique de votre analyse."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Confondre focalisation et spécialisation (erreur la plus répandue en France et au Maroc). N'oubliez jamais : la Spécialisation concerne la largeur de la gamme de produits (un seul métier) ; la Focalisation concerne la largeur de la cible de clientèle (une micro-niche). Une entreprise spécialisée peut cibler le grand public.",
      academicInsight: "Répétez-vous cette distinction fondamentale avant l'entrée en salle d'examen."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "La focalisation est une forme restreinte de Différenciation ou de Domination par les coûts. Elle s'oppose aux stratégies de volume et de masse. Elle recourt fréquemment à l'Internationalisation pour trouver d'autres niches équivalentes dans d'autres pays et ainsi survivre en agrégeant des micro-marchés.",
      academicInsight: "Elle utilise des alliances défensives pour bloquer l'arrivée de généralistes dans son écosystème."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Les coopératives d'huile d'Argan haut de gamme à forte labellisation bio exportatrice, ou les maisons de couture traditionnelles haut de gamme à Fès fabriquant des caftans sur-mesure d'exception pour une clientèle royale et internationale.\n- International : Ferrari (focalisation-différenciation), limitant sa production pour préserver la rareté.",
      academicInsight: "Le secteur de l'argan certifié d'origine illustre parfaitement la focalisation-différenciation géographique et agricole nationale."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Retrouvez l'étude de cas d'examen dédiée aux stratégies de niche dans l'onglet 'Simulateur d'Examen'. Elle aborde la trajectoire d'une entreprise agroalimentaire spécialisée dans le sans-gluten au Maroc.",
      academicInsight: "La correction analyse précisément l'élasticité et le comportement d'achat de la clientèle de niche."
    }
  }
};
