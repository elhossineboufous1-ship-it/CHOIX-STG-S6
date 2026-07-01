/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrategyChapter } from "../../types";

export const DEPLOYMENT_CHAPTERS: { [strategySlug: string]: { [chapterId: number]: StrategyChapter } } = {
  internationalisation: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "L'internationalisation est la stratégie par laquelle une entreprise étend ses activités commerciales, industrielles ou de services au-delà de ses frontières nationales. Ce déploiement géographique peut aller de la simple exportation contractuelle à l'implantation d'unités de production autonomes (Investissement Direct à l'Étranger - IDE).",
      academicInsight: "Elle traduit un changement d'échelle géographique du cycle d'exploitation de la firme."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour surmonter les limites de taille du marché domestique (saturation de la demande locale) ou pour capter des facteurs de compétitivité indisponibles localement (matières premières rares, technologies de pointe, main-d'œuvre qualifiée à coût optimal).",
      academicInsight: "Elle répond au besoin d'expansion et d'amortissement global des actifs intangibles."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique s'articule autour de deux grands modèles théoriques académiques : 1) Le Paradigme OLI de John Dunning (Ownership, Location, Internationalization). Une entreprise s'internationalise par IDE si elle possède des avantages spécifiques (O - brevets, marque), si le pays d'accueil présente des avantages de localisation (L - fiscalité, coûts) et s'il est plus rentable d'internaliser ces avantages (I) plutôt que de vendre des licences. 2) Le Modèle d'Uppsala, qui décrit une internationalisation progressive par étapes (apprentissage par la pratique), commençant par des pays culturellement proches avant de s'étendre mondialement.",
      academicInsight: "Elle vise l'exploitation globale des économies de champ et d'échelle de la firme."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "L'internationalisation est recommandée lorsque : 1) Le marché intérieur est saturé ou verrouillé par des oligopoles. 2) L'entreprise possède un produit ou un savoir-faire hautement compétitif et facilement réplicable à l'étranger. 3) Des accords de libre-échange facilitent l'accès aux pays cibles. 4) Les clients historiques s'implantent à l'étranger, exigeant un suivi mondial (suivi de clientèle).",
      academicInsight: "Situation idéale : Posséder un avantage concurrentiel transférable sans coûts d'adaptation prohibitifs."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À éviter si : 1) Les ressources managériales et financières de la firme sont déjà saturées par la défense du marché intérieur face à une offensive de concurrents étrangers. 2) L'écart culturel, juridique ou politique ('Distance institutionnelle') avec le pays d'accueil est trop élevé, menaçant l'entreprise de surcoûts d'apprentissage critiques ('Liability of Foreignness').",
      academicInsight: "S'internationaliser sans assise domestique solide conduit presque toujours à un échec par manque de base arrière financière."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Exportation indirecte ou directe : Vendre depuis le pays d'origine via des intermédiaires ou une force de vente propre.\n- Accords contractuels (Franchise / Licence) : Transférer le droit d'exploitation de la marque ou technologie.\n- Joint-Venture internationale : Créer une filiale commune avec un partenaire local pour partager les risques et contourner les barrières réglementaires.\n- Filiale à 100% (IDE) : Rachat d'une entreprise locale (M&A) ou création de site vert (Greenfield).",
      academicInsight: "Le choix du mode d'entrée dépend du niveau de contrôle souhaité et du capital engagé."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Accès à des marchés géants à fort pouvoir d'achat, diversification géographique diluant le risque de récession nationale, allongement du cycle de vie du produit (vendre dans des pays en développement des produits matures en Occident), et accès à des ressources techniques ou à des bassins de talents exclusifs.",
      academicInsight: "Elle permet de réaliser un arbitrage économique global sur le coût des facteurs (fiscalité, salaires)."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque de change (fluctuation des monnaies), le risque politique et de nationalisation d'actifs, le risque opérationnel lié au manque de compréhension culturelle des consommateurs locaux, et les coûts de coordination managériale croissants à cause de la dispersion géographique et des fuseaux horaires.",
      academicInsight: "Risque lourd d'asymétrie réglementaire et de litiges juridiques internationaux complexes."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Relais de croissance géographique', 'IDE', 'Filiale d'exportation', 'Adaptation aux marchés cibles', 'Accords de libre-échange'.\nLes indices cachés : Émergence de revenus en devises étrangères dans le bilan, création de directions régionales (ex: Direction Afrique), rachat d'acteurs locaux à l'étranger.\nLes pièges : Ne pas confondre la simple exportation passive et ponctuelle avec une stratégie d'internationalisation active, structurée et durable.",
      academicInsight: "Examinez si l'internationalisation s'accompagne d'une réelle structure de contrôle à l'étranger."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "L'énoncé classique décrit une grande banque ou une entreprise de BTP marocaine qui rachète des banques locales au Sénégal, au Gabon et en Côte d'Ivoire. La question : 'Qualifiez le mode de développement de l'entreprise. En vous basant sur le paradigme OLI de Dunning et le modèle d'Uppsala, justifiez le choix de cette expansion géographique graduelle.'",
      academicInsight: "Le professeur attend une maîtrise parfaite des théories d'internationalisation et une critique des modes d'entrée."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de copie d'excellence : 1) Définissez l'internationalisation (et qualifiez le mode d'entrée : IDE, Joint-venture). 2) Citez le paradigme OLI de Dunning (démontrez les avantages O, L, et I présents dans le texte). 3) Appliquez le modèle d'Uppsala si le déploiement est progressif et régional. 4) Évaluez de manière critique les risques politiques, de change, et culturels.",
      academicInsight: "Mentionnez le concept de 'distance culturelle' pour valoriser la rigueur universitaire de votre analyse."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Oublier d'analyser le mode d'entrée. Dire 'l'entreprise s'internationalise' sans préciser s'il s'agit d'exportation, de licence ou d'IDE témoigne d'un manque de rigueur académique. Une autre erreur est de supposer qu'un produit national cartonnera forcément à l'étranger sans adaptation locale.",
      academicInsight: "Distinguez toujours internationalisation commerciale et internationalisation industrielle."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "L'internationalisation est complémentaire de la Spécialisation (élargissement de cible) ou de la Diversification (portefeuille mondial). Elle s'appuie très souvent sur des Alliances stratégiques internationales pour pénétrer des pays complexes et requiert une stratégie fine de Localisation (Glocalisation) pour réussir commercialement.",
      academicInsight: "Elle s'oppose aux replis stratégiques de recentrage domestique."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Attijariwafa Bank, qui s'est internationalisée massivement dans plus de 15 pays d'Afrique sub-saharienne en rachetant des banques locales (ex: Crédit du Sénégal, CBAO), devenant un leader bancaire panafricain.\n- International : Netflix, déployé dans plus de 190 pays en s'appuyant sur des infrastructures cloud globales et en produisant des contenus locaux spécifiques.",
      academicInsight: "Attijariwafa Bank incarne la stratégie de déploiement panafricain par excellence du capital marocain."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Consultez l'onglet 'Simulateur d'Examen' pour travailler sur le Cas complet d'Attijariwafa Bank. Ce cas présente la dynamique de conquête géographique régionale et les arbitrages réglementaires inhérents aux filiales étrangères.",
      academicInsight: "La grille d'évaluation valorise l'analyse des risques réglementaires bancaires en Afrique."
    }
  },
  alliances: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "Une alliance stratégique est un accord de coopération par lequel deux ou plusieurs entreprises indépendantes, et parfois concurrentes, décident de mettre en commun des ressources, des compétences ou des activités spécifiques afin d'atteindre un objectif stratégique commun tout en conservant leur autonomie juridique et économique respective.",
      academicInsight: "C'est une structure de gouvernance hybride combinant coopération et compétition."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour pallier l'insuffisance de ressources internes sans supporter les coûts financiers astronomiques et les risques d'intégration d'une fusion-acquisition. Elle permet d'accéder instantanément à un marché protégé, à une technologie brevetée ou à une échelle de production critique par la mise en commun des actifs.",
      academicInsight: "Elle répond à une exigence de rapidité d'exécution stratégique sur des marchés en mutation rapide."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique de l'alliance repose sur le concept de 'coopétition' (coopération active sur l'amont R&D pour diviser les coûts fixes, et compétition féroce sur l'aval commercial). Elle s'explique théoriquement par la Théorie des Jeux (le dilemme du prisonnier montre que la coopération stratégique produit un équilibre supérieur à la guerre d'usure) et par la Théorie des Ressources de Barney (mise en commun d'actifs complémentaires créant une ressource conjointe inimitable).",
      academicInsight: "Elle minimise les risques financiers de démarrage en répartissant l'exposition sur plusieurs têtes."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "L'alliance est recommandée lorsque : 1) Les investissements requis pour développer un nouveau projet dépassent la capacité financière d'une seule firme. 2) Les compétences nécessaires pour concevoir une offre sont pluridisciplinaires et détenues par des acteurs d'industries différentes. 3) Pénétrer un marché étranger exige un partenaire local pour respecter la réglementation nationale.",
      academicInsight: "Situation idéale : Complémentarité parfaite des ressources sans asymétrie de pouvoir majeure."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À proscrire absolument si : 1) Le partenaire ciblé est en situation d'asymétrie cognitive majeure et risque de piller vos secrets industriels sans réciprocité (risque d'apprentissage opportuniste). 2) Les cultures d'entreprise des alliés sont incompatibles, garantissant la paralysie des comités de gouvernance. 3) L'alliance viole le droit de la concurrence (entente illicite ou cartel).",
      academicInsight: "Les alliances de faiblesse (deux entreprises en détresse s'alliant pour survivre) accélèrent généralement la chute des deux alliés."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Alliances de Co-intégration (ou d'Échelle) : Les alliés mettent en commun des actifs similaires pour atteindre une taille critique (ex: achat groupé).\n- Alliances Complémentaires : Les partenaires apportent des actifs hétérogènes et complémentaires (ex: l'un conçoit la puce, l'autre fabrique l'appareil).\n- Alliances de Pseudo-concentration : Création d'une entité commune pour commercialiser des produits développés indépendamment.\n- Joint-Venture (Filiale commune d'alliance) : Création d'une structure juridique tierce détenue conjointement.",
      academicInsight: "La joint-venture est la forme d'alliance la plus stable et engageante."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Partage complet des risques financiers et des investissements de R&D, flexibilité opérationnelle (il est plus facile de dénouer une alliance que de revendre une filiale acquise), accélération de la vitesse d'entrée sur le marché, et enrichissement mutuel du capital de compétences des équipes.",
      academicInsight: "Elle favorise un apprentissage organisationnel croisé accéléré."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Le risque de 'pillage' technologique par le partenaire (asymétrie d'apprentissage), la paralysie décisionnelle due aux conflits de gouvernance (conflits d'objectifs entre alliés), la dépendance excessive vis-à-vis des forces du partenaire, et le risque d'évolution divergente des intérêts à moyen terme.",
      academicInsight: "Le taux d'échec historique des alliances stratégiques à 5 ans est estimé à plus de 50%."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Coopération inter-firmes', 'Mise en commun de compétences', 'Création d'une entité conjointe', 'Partenariat technologique', 'Indépendance préservée'.\nLes indices cachés : Accords de cross-licensing, absence de transaction financière d'acquisition dans les textes décrivant pourtant une collaboration poussée.\nLes pièges : Ne pas confondre alliance stratégique et fusion-acquisition : dans l'alliance, les entreprises restent juridiquement indépendantes et distinctes.",
      academicInsight: "Vérifiez toujours s'il y a eu disparition des personnalités juridiques d'origine ou maintien."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "L'énoncé décrit deux géants de l'automobile (comme Renault et Nissan à l'époque, ou RAM rejoignant OneWorld) collaborant pour concevoir des moteurs communs. La question classique : 'Analysez la nature et les objectifs de cette collaboration. Quels sont les risques de pillage technologique et comment la structure de gouvernance choisie permet-elle de les atténuer ?'",
      academicInsight: "Le professeur évalue votre capacité à modéliser la coopétition et à identifier les mécanismes de protection contractuelle."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de copie d'excellence : 1) Définissez l'alliance stratégique (et précisez sa typologie : complémentaire ou co-intégration). 2) Expliquez l'intérêt économique via le concept de coopétition (Nalebuff & Brandenburger). 3) Citez la théorie des ressources : création d'un avantage concurrentiel collaboratif. 4) Listez les risques contractuels et proposez des solutions d'équilibrage de gouvernance (ex: brevets conjoints, clauses de non-divulgation).",
      academicInsight: "Utilisez le terme 'Gouvernance relationnelle' pour briller auprès de votre correcteur."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Utiliser indifféremment les mots 'fusion', 'acquisition', 'alliance' et 'partenariat commercial standard'. Ce sont des réalités juridiques et managériales totalement hétérogènes. Une alliance n'implique pas le rachat d'une entreprise par une autre, et dépasse la simple relation client-fournisseur ponctuelle.",
      academicInsight: "La préservation de l'indépendance juridique des alliés est la clé de voûte de la définition."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "L'alliance est l'alternative de compromis à l'Intégration verticale complète ou à l'acquisition dans le cadre d'une Diversification. Elle soutient l'Internationalisation en fournissant l'ancrage local requis et s'associe à la Localisation pour capter les écosystèmes industriels régis par les clusters.",
      academicInsight: "Elle permet d'atteindre l'échelle requise par la domination par les coûts sans en assumer le risque capitalistique complet."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Royal Air Maroc (RAM) rejoignant l'alliance mondiale de compagnies aériennes 'OneWorld' pour étendre son réseau mondial par des partages de codes (code-sharing) sans acheter d'avions supplémentaires.\n- International : L'alliance historique Renault-Nissan-Mitsubishi (partage de plateformes industrielles communes et achats groupés d'acier et de pneus).",
      academicInsight: "L'intégration de RAM à Oneworld est l'exemple aérien national de coopération de réseau par excellence."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Examinez l'étude de cas d'alliance dans l'onglet 'Simulateur d'Examen' pour comprendre comment modéliser un cas de coopétition complexe de niveau Master d'université.",
      academicInsight: "La correction insiste sur l'importance de l'équilibre des pouvoirs dans le comité de pilotage conjoint."
    }
  },
  localisation: {
    1: {
      id: 1,
      title: "Définition approfondie",
      content: "La stratégie de localisation (ou glocalisation) consiste pour une entreprise globale à implanter ses sites de production, d'assemblage ou d'approvisionnement à proximité immédiate de ses marchés cibles, et à adapter précisément les caractéristiques de ses produits, de sa communication et de son réseau de vente aux spécificités culturelles, économiques et réglementaires locales.",
      academicInsight: "C'est l'adaptation locale systématique des maillons opérationnels de la chaîne de valeur globale."
    },
    2: {
      id: 2,
      title: "Pourquoi cette stratégie existe-t-elle ?",
      content: "Elle existe pour résoudre la tension permanente entre le besoin d'uniformisation globale (pour réaliser des économies d'échelle) et l'exigence d'adaptation locale (pour séduire les consommateurs finaux aux habitudes culturelles divergentes et contourner les barrières protectionnistes).",
      academicInsight: "Elle cherche à capturer le meilleur des deux mondes : l'efficacité globale et la résonance locale."
    },
    3: {
      id: 3,
      title: "La logique économique",
      content: "La logique économique repose sur la réduction drastique des coûts logistiques d'approche (droits de douane, frais de transport maritime de conteneurs, délais d'expédition) par le rapprochement physique de l'usine et de l'acheteur. Elle s'appuie également sur la théorie des 'clusters' industriels de Porter (l'ancrage local dans une grappe d'équipementiers génère des externalités positives massives de savoir-faire, d'infrastructures communes et de réactivité logistique).",
      academicInsight: "Elle permet un arbitrage économique fin sur le coût local de la main-d'œuvre et de la logistique."
    },
    4: {
      id: 4,
      title: "Quand choisir cette stratégie ?",
      content: "La localisation/glocalisation s'impose si : 1) Les goûts alimentaires, culturels ou technologiques des consommateurs cibles varient radicalement d'un pays à l'autre (ex: produits laitiers). 2) Les barrières douanières à l'importation de produits finis sont prohibitives, tandis que l'importation de composants ou l'assemblage local est favorisé par la fiscalité. 3) Le produit est lourd et volumineux (sucre, ciment, voitures), rendant les coûts de transport rédhibitoires.",
      academicInsight: "Situation idéale : Un marché d'accueil de taille critique justifiant l'amortissement d'un outil de production local dédié."
    },
    5: {
      id: 5,
      title: "Quand NE PAS choisir cette stratégie ?",
      content: "À éviter lorsque : 1) Le produit est un bien de luxe ou technologique hautement standardisé dont l'attrait mondial repose précisément sur son origine géographique certifiée (ex: Champagne français, montre suisse, microprocesseur américain). Localiser dénaturerait la valeur perçue. 2) Les économies d'échelle centralisées à l'usine d'origine sont si gigantesques qu'elles compensent largement les surcoûts logistiques d'expédition.",
      academicInsight: "La sur-localisation fragmente les processus industriels de l'entreprise et anéantit l'effet d'échelle global."
    },
    6: {
      id: 6,
      title: "Les variantes",
      content: "- Glocalisation (Glocalization) : Modèle hybride associant design global et ajustement local de la communication ou des recettes (ex: McDo Maroc proposant des recettes spécifiques).\n- Localisation industrielle pure : Implanter des usines complètes intégrant des fournisseurs locaux (ex: Renault Tanger Melloussa).\n- Localisation commerciale autonome : Filiale locale gérant l'offre de manière indépendante.",
      academicInsight: "La glocalisation est le raffinement stratégique moderne des firmes transnationales."
    },
    7: {
      id: 7,
      title: "Les avantages",
      content: "Élimination quasi-totale des barrières tarifaires et douanières, immunité face aux perturbations des chaînes logistiques maritimes intercontinentales, forte acceptabilité politique par la création d'emplois locaux directs, réactivité logistique maximale (flux tendus de proximité), et excellente adaptation aux exigences du consommateur local.",
      academicInsight: "Elle renforce l'intégration politique et l'image de citoyenneté locale de l'entreprise."
    },
    8: {
      id: 8,
      title: "Les risques",
      content: "Perte radicale des économies d'échelle globales par la duplication d'usines de petite taille dans chaque pays, surcoûts d'adaptation marketing et industriels élevés, complexité organisationnelle croissante due à la gestion de dizaines de variantes locales du produit, et risque de dérive de qualité si les équipementiers locaux ne respectent pas les standards du groupe.",
      academicInsight: "Risque de 'balkanisation' de la firme où chaque filiale locale s'isole du reste du groupe."
    },
    9: {
      id: 9,
      title: "Comment reconnaître cette stratégie dans une étude de cas ?",
      content: "Les mots-clés : 'Ancrage territorial', 'Adaptation aux habitudes de consommation régionales', 'Écosystème de fournisseurs de proximité', 'Taux d'intégration locale', 'Think global, act local'.\nLes indices cachés : Établissement d'une usine d'assemblage (CKD) à l'étranger, modification de la recette ou du packaging pour un marché spécifique, embauche massive de dirigeants locaux.\nLes pièges : Ne pas confondre la localisation (adaptation profonde de la production/produit) avec une simple stratégie d'exportation standardisée sans ancrage local.",
      academicInsight: "Vérifiez si l'entreprise a transféré une partie substantielle de son outil productif ou décisionnel dans le pays cible."
    },
    10: {
      id: 10,
      title: "Comment un professeur construit une question dessus ?",
      content: "L'énoncé classique décrit une multinationale agroalimentaire (comme Danone ou Renault) adaptant ses recettes laitières ou sa logistique au Maroc en s'appuyant sur les coopératives laitières nationales. La question : 'Analysez la pertinence de la stratégie d'ancrage local menée par l'entreprise. En quoi la conciliation entre efficience globale et adaptation locale constitue-t-elle le défi majeur de son organisation industrielle ?'",
      academicInsight: "Le professeur évalue votre compréhension du paradoxe intégration-différenciation géographique (cadre de Bartlett & Ghoshal)."
    },
    11: {
      id: 11,
      title: "Comment répondre parfaitement ?",
      content: "Structure de copie d'excellence : 1) Définissez la localisation et la glocalisation. 2) Citez le cadre d'analyse de Bartlett & Ghoshal (forces d'intégration globale vs forces de réactivité locale). 3) Démontrez que l'entreprise exploite les avantages de localisation (le 'L' du paradigme OLI de Dunning). 4) Analysez la performance par le taux d'intégration locale et les économies logistiques de proximité.",
      academicInsight: "Valorisez votre copie en mentionnant le concept de 'co-spécification des actifs' avec l'écosystème local d'équipementiers."
    },
    12: {
      id: 12,
      title: "Les erreurs fréquentes",
      content: "Croire que localiser signifie simplement traduire une étiquette de produit. C'est une restructuration profonde de la chaîne logistique, de la production et de l'ingénierie produit. Autre erreur : négliger l'impact financier de la duplication des investissements d'outillage industriel dans chaque filiale.",
      academicInsight: "Distinguez l'adaptation de surface (marketing) de l'adaptation en profondeur (industrielle)."
    },
    13: {
      id: 13,
      title: "Comparaison avec toutes les autres stratégies",
      content: "La localisation est le complément indispensable de l'Internationalisation commerciale de masse. Elle s'oppose à l'uniformisation globale de la Domination par les coûts centralisée, mais peut recréer une domination par les coûts de proximité. Elle s'appuie fréquemment sur des Alliances avec les acteurs locaux pour accélérer l'intégration territoriale.",
      academicInsight: "Elle tire sa performance de l'existence de clusters géographiques hautement performants."
    },
    14: {
      id: 14,
      title: "Exemples réels",
      content: "- Maroc : Centrale Danone, adaptant ses produits (recettes laitières à texture et goûts spécifiques comme la boisson lactée Raïbi ou la gamme économique 'M'faddal') pour correspondre au pouvoir d'achat et aux rituels de consommation locaux.\n- International : Coca-Cola ajustant la teneur en sucre et la communication de ses boissons selon la réglementation et les préférences gustatives de chaque continent.",
      academicInsight: "L'adaptation de Centrale Danone au Maroc est une illustration clinique de glocalisation agroalimentaire."
    },
    15: {
      id: 15,
      title: "Grandes études de cas",
      content: "Le Cas Renault-Melloussa (Tanger) disponible dans l'onglet 'Simulateur d'Examen' analyse en détail les arbitrages de localisation industrielle et d'intégration d'écosystèmes d'équipementiers locaux.",
      academicInsight: "La correction détaille la synergie logistique directe avec l'infrastructure Tanger Med."
    }
  }
};
