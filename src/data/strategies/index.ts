/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrategyDetails, CompatibilityCell, DecisionNode } from "../../types";

export const STRATEGY_METADATA: Omit<StrategyDetails, "chapters">[] = [
  {
    id: "specialisation",
    name: "Spécialisation",
    slug: "specialisation",
    category: "Croissance",
    tagline: "Concentrer ses forces sur un métier unique pour exceller par l'effet d'expérience.",
    iconName: "Target",
    academicImportance: "Critique",
    mindMap: {
      core: "Spécialisation",
      branches: [
        { title: "Fondements Économiques", items: ["Courbe d'expérience", "Économies d'échelle", "Domaine d'Activité Unique (DOM)"] },
        { title: "Limites stratégiques", items: ["Obsolescence technologique", "Saturation de la demande", "Rigidité organisationnelle"] },
        { title: "Indicateurs cas", items: ["EBITDA stable", "Forte part de marché relative", "Capex ciblé"] }
      ]
    },
    keyMetrics: [
      { label: "Part de Marché", value: "Dominante", desc: "Recherche d'un statut de leader ou co-leader sur le segment." },
      { label: "Marge Opérationnelle", value: "+ Élevée", desc: "Optimisée par la baisse des coûts unitaires de production." },
      { label: "Diversification financière", value: "Nulle", desc: "Risque maximal concentré sur un seul marché." }
    ]
  },
  {
    id: "diversification",
    name: "Diversification",
    slug: "diversification",
    category: "Croissance",
    tagline: "S'étendre vers de nouveaux Domaines d'Activité Stratégique (DAS) pour créer des synergies.",
    iconName: "Layers",
    academicImportance: "Critique",
    mindMap: {
      core: "Diversification",
      branches: [
        { title: "Types", items: ["Liée / Horizontale / Verticale", "Conglomérale / Non liée"] },
        { title: "Théories", items: ["Théorie des ressources (Penrose)", "Effet de portefeuille (Markowitz)"] },
        { title: "Risques", items: ["Dispersion des ressources", "Conglomerate discount", "Conflit d'agence"] }
      ]
    },
    keyMetrics: [
      { label: "Secteurs d'activité", value: "Multiples", desc: "Présence sur au moins deux DAS distincts." },
      { label: "Partage des risques", value: "Élevé", desc: "Répartition de la volatilité financière entre activités." },
      { label: "Synergies", value: "Variable", desc: "Fortes en diversification liée, faibles en conglomérale." }
    ]
  },
  {
    id: "recentrage",
    name: "Recentrage",
    slug: "recentrage",
    category: "Croissance",
    tagline: "Se désengager d'activités non rentables pour se refocaliser sur son coeur de métier.",
    iconName: "RotateCcw",
    academicImportance: "Avancée",
    mindMap: {
      core: "Recentrage",
      branches: [
        { title: "Déclencheurs", items: ["Perte de contrôle", "Besoin de cash", "Conglomerate discount"] },
        { title: "Mises en oeuvre", items: ["Cession d'actifs", "Spin-off", "Externalisation massive"] },
        { title: "Théorie clé", items: ["Théorie des limites de la croissance de Penrose", "Théorie des coûts d'agence"] }
      ]
    },
    keyMetrics: [
      { label: "Taille du portefeuille", value: "Réduite", desc: "Baisse du nombre de DAS suite aux cessions." },
      { label: "Trésorerie disponible", value: "Forte", desc: "Améliorée par la vente des activités secondaires." },
      { label: "Focus managérial", value: "Maximal", desc: "Concentration des efforts sur le coeur de métier." }
    ]
  },
  {
    id: "integration",
    name: "Intégration",
    slug: "integration",
    category: "Manœuvre",
    tagline: "Prendre le contrôle des étapes amont (fournisseurs) ou aval (distributeurs) de sa chaîne de valeur.",
    iconName: "ArrowDownCircle",
    academicImportance: "Critique",
    mindMap: {
      core: "Intégration Verticale",
      branches: [
        { title: "Sens de l'intégration", items: ["Amont (Fournisseurs / Sécurisation)", "Aval (Distribution / Contrôle)"] },
        { title: "Théorie Fondatrice", items: ["Coûts de transaction (Williamson)", "Actifs spécifiques"] },
        { title: "Conséquences", items: ["Augmentation des coûts fixes", "Baisse de la flexibilité"] }
      ]
    },
    keyMetrics: [
      { label: "Marge brute", value: "Captée", desc: "Internalisation des marges des fournisseurs/distributeurs." },
      { label: "Coûts de transaction", value: "Minimisés", desc: "Élimination des négociations et litiges du marché." },
      { label: "Flexibilité globale", value: "Faible", desc: "Lourdeur opérationnelle due aux actifs industriels fixes." }
    ]
  },
  {
    id: "externalisation",
    name: "Externalisation",
    slug: "externalisation",
    category: "Manœuvre",
    tagline: "Confier des activités hors-coeur de métier à des partenaires spécialisés.",
    iconName: "ExternalLink",
    academicImportance: "Critique",
    mindMap: {
      core: "Externalisation",
      branches: [
        { title: "Motivations", items: ["Variabilisation des coûts", "Focus compétences", "Flexibilité"] },
        { title: "Modalités", items: ["Sous-traitance", "Franchise", "BPO (Business Process Outsourcing)"] },
        { title: "Risques majeurs", items: ["Perte de savoir-faire", "Dépendance du prestataire", "Coûts cachés"] }
      ]
    },
    keyMetrics: [
      { label: "Coûts fixes", value: "Réduits", desc: "Transformation de charges fixes en charges variables." },
      { label: "Agilité stratégique", value: "Maximale", desc: "Capacité à changer rapidement de prestataire." },
      { label: "Risque de fuite", value: "Moyen", desc: "Danger de transfert involontaire de brevets/processus." }
    ]
  },
  {
    id: "differenciation",
    name: "Différenciation",
    slug: "differenciation",
    category: "Générique",
    tagline: "Créer une offre unique perçue comme supérieure par le client pour justifier un prix premium.",
    iconName: "Award",
    academicImportance: "Critique",
    mindMap: {
      core: "Différenciation",
      branches: [
        { title: "Variantes", items: ["Par le haut (Sophistication / Apple)", "Par le bas (Épuration / Dacia)"] },
        { title: "Leviers", items: ["Design & R&D", "Marketing & Image de marque", "Qualité de service"] },
        { title: "Théorie de base", items: ["Avantage concurrentiel de Porter", "Monopole temporaire"] }
      ]
    },
    keyMetrics: [
      { label: "Price Premium", value: "Élevé", desc: "Capacité à fixer un prix nettement supérieur au marché." },
      { label: "Dépenses R&D / Mkt", value: "Massives", desc: "Investissement continu pour maintenir l'unicité." },
      { label: "Sensibilité prix", value: "Faible", desc: "Fidélisation de la clientèle insensible aux hausses." }
    ]
  },
  {
    id: "domination_couts",
    name: "Domination par les coûts",
    slug: "domination_couts",
    category: "Générique",
    tagline: "Atteindre de manière systématique les coûts de production les plus bas du secteur.",
    iconName: "TrendingDown",
    academicImportance: "Critique",
    mindMap: {
      core: "Domination-Coûts",
      branches: [
        { title: "Leviers fondamentaux", items: ["Effets d'échelle", "Standardisation extrême", "Processus optimisés"] },
        { title: "Pratiques opérationnelles", items: ["No-frills (sans fioritures)", "Pression sur les fournisseurs"] },
        { title: "Risques critiques", items: ["Imitation rapide", "Guerre des prix destructive", "Image bas de gamme"] }
      ]
    },
    keyMetrics: [
      { label: "Coût unitaire", value: "Minimal", desc: "Baisse continue par l'amortissement des coûts fixes." },
      { label: "Volume de vente", value: "Massif", desc: "Nécessaire pour rentabiliser les faibles marges unitaires." },
      { label: "Marge unitaire", value: "Réduite", desc: "Compensée par l'immensité des quantités vendues." }
    ]
  },
  {
    id: "concentration",
    name: "Concentration / Focalisation",
    slug: "concentration",
    category: "Générique",
    tagline: "Cibler une niche étroite de clientèle délaissée par les grands concurrents généralistes.",
    iconName: "Eye",
    academicImportance: "Moyenne",
    mindMap: {
      core: "Focalisation",
      branches: [
        { title: "Types", items: ["Focalisation-Coût (Bas de gamme ciblé)", "Focalisation-Différenciation (Luxe / Spécifique)"] },
        { title: "Motivations", items: ["Ressources limitées", "Besoins hyper-spécifiques du segment"] },
        { title: "Risques", items: ["Segment trop étroit", "Attraction de géants", "Disparition de la niche"] }
      ]
    },
    keyMetrics: [
      { label: "Taille de la cible", value: "Étroite", desc: "Volume global limité à un sous-segment du marché." },
      { label: "Expertise perçue", value: "Maximale", desc: "Position d'expert absolu sur le besoin identifié." },
      { label: "Marge unitaire", value: "Très forte", desc: "Valorisation extrême de la spécialisation technique." }
    ]
  },
  {
    id: "internationalisation",
    name: "Internationalisation",
    slug: "internationalisation",
    category: "Déploiement",
    tagline: "Déployer ses activités hors du marché national pour capter de nouveaux relais de croissance.",
    iconName: "Globe",
    academicImportance: "Critique",
    mindMap: {
      core: "Internationalisation",
      branches: [
        { title: "Motifs", items: ["Saturation locale", "Accès ressources", "Avantage géographique"] },
        { title: "Modes d'entrée", items: ["Exportation", "Licence / Franchise", "Filiale d'IDE (Greenfield / Acquisition)"] },
        { title: "Théories clés", items: ["Modèle d'Uppsala", "Paradigme OLI de Dunning"] }
      ]
    },
    keyMetrics: [
      { label: "Chiffre d'Affaires Export", value: "Croissant", desc: "Part grandissante des revenus générés à l'étranger." },
      { label: "Exposition change", value: "Forte", desc: "Risque de fluctuation des devises étrangères." },
      { label: "Coûts d'adaptation", value: "Moyen", desc: "Dépenses requises pour adapter l'offre aux marchés cibles." }
    ]
  },
  {
    id: "alliances",
    name: "Alliances stratégiques",
    slug: "alliances",
    category: "Déploiement",
    tagline: "Coopérer avec des concurrents ou des partenaires complémentaires tout en restant indépendants.",
    iconName: "Users",
    academicImportance: "Moyenne",
    mindMap: {
      core: "Alliances",
      branches: [
        { title: "Typologie", items: ["Co-intégration (Échelles)", "Pseudo-concentration", "Complémentaires (Compétences)"] },
        { title: "Gouvernance", items: ["Joint-venture (Filiale commune)", "Accords contractuels / Consoritum"] },
        { title: "Théories", items: ["Coopétition", "Théorie du comportement de l'organisation"] }
      ]
    },
    keyMetrics: [
      { label: "Coût de d'entrée", value: "Partagé", desc: "Investissements de départ divisés entre alliés." },
      { label: "Vitesse d'accès", value: "Rapide", desc: "Gain de temps majeur en exploitant le réseau de l'autre." },
      { label: "Risque de pillage", value: "Moyen", desc: "Danger d'appropriation de technologie par le partenaire." }
    ]
  },
  {
    id: "localisation",
    name: "Localisation / Glocalisation",
    slug: "localisation",
    category: "Déploiement",
    tagline: "Ancrer sa production ou adapter son offre aux particularités locales pour optimiser la compétitivité.",
    iconName: "MapPin",
    academicImportance: "Avancée",
    mindMap: {
      core: "Glocalisation",
      branches: [
        { title: "Objectifs", items: ["Réduction droits de douane", "Adaptation culturelle", "Proximité logistique"] },
        { title: "Modèles d'implantation", items: ["Clusters (Détroit, Tanger)", "Filiales locales autonomes"] },
        { title: "Concepts", items: ["Global design, local adjustment", "Sensibilité pays"] }
      ]
    },
    keyMetrics: [
      { label: "Coûts de transport", value: "Minimes", desc: "Optimisation de la logistique par rapprochement physique." },
      { label: "Taux d'intégration locale", value: "+ 50%", desc: "Part de fournisseurs locaux dans le produit fini." },
      { label: "Acceptabilité locale", value: "Excellente", desc: "Soutien des autorités locales et des consommateurs." }
    ]
  }
];

export const COMPATIBILITY_MATRIX: CompatibilityCell[] = [
  {
    strategyA: "Spécialisation",
    strategyB: "Diversification",
    status: "INCOMPATIBLE",
    explanation: "Ce sont les deux opposés du spectre de croissance corporative. Une entreprise ne peut pas simultanément concentrer ses forces sur un segment unique et se disperser sur des DAS multiples sous peine de perdre son identité stratégique.",
    academicTheory: "Théorie des ressources de Penrose (les limites de capacité managériale interdisent de mener de front les deux)."
  },
  {
    strategyA: "Différenciation",
    strategyB: "Domination_couts",
    status: "INCOMPATIBLE",
    explanation: "Porter qualifie cette combinaison de 'Stuck in the Middle' (Enlisement dans la voie médiane). Le low-cost exige de supprimer toute fioriture, tandis que la différenciation exige des investissements massifs en qualité et R&D.",
    academicTheory: "Théorie de l'Avantage Concurrentiel de Michael Porter (incompatibilité des cultures d'entreprise)."
  },
  {
    strategyA: "Spécialisation",
    strategyB: "Internationalisation",
    status: "COMPATIBLE",
    explanation: "Synergie extrêmement puissante. La spécialisation permet de devenir un expert incontesté d'un produit, tandis que l'internationalisation élargit la taille critique du marché cible pour amortir les investissements.",
    academicTheory: "Modèle de croissance par élargissement géographique du marché."
  },
  {
    strategyA: "Diversification",
    strategyB: "Recentrage",
    status: "CONDITIONNEL",
    explanation: "Le recentrage est la conséquence naturelle d'une diversification excessive ou mal maîtrisée (conglomérat en perte de vitesse). Les deux se succèdent généralement de manière cyclique.",
    academicTheory: "Cycle de vie des structures d'entreprises (Chandler)."
  },
  {
    strategyA: "Intégration",
    strategyB: "Externalisation",
    status: "INCOMPATIBLE",
    explanation: "Incompatible pour le même maillon de la chaîne de valeur : on ne peut pas internaliser (faire) et externaliser (faire faire) la même activité industrielle.",
    academicTheory: "Théorie du 'Make or Buy' de Coase et Williamson."
  },
  {
    strategyA: "Différenciation",
    strategyB: "Externalisation",
    status: "COMPATIBLE",
    explanation: "Très forte synergie. L'entreprise se concentre sur les maillons différenciants (design, marketing, R&D) et externalise l'assemblage ou la logistique standardisée (ex: Apple).",
    academicTheory: "Théorie de l'entreprise creuse (Nike, Apple)."
  }
];

export const DECISION_TREE: DecisionNode[] = [
  {
    id: "root",
    question: "Quelle est votre priorité stratégique actuelle ?",
    options: [
      { label: "Croître et étendre mes activités", nextId: "growth_path", explanation: "Se focaliser sur l'expansion de l'entreprise" },
      { label: "Améliorer mes opérations et ma chaîne de valeur", nextId: "operations_path", explanation: "Se focaliser sur l'organisation industrielle et de soutien" },
      { label: "Définir mon positionnement face aux concurrents directs", nextId: "competitive_path", explanation: "Se focaliser sur l'avantage concurrentiel direct" }
    ]
  },
  {
    id: "growth_path",
    question: "Vos ressources financières et managériales sont-elles abondantes ?",
    options: [
      { label: "Oui, nous avons d'importants excédents de cash", nextId: "abundant_resources", explanation: "Permet d'envisager des options intensives en capital" },
      { label: "Non, nos ressources sont limitées ou à protéger", nextId: "restricted_resources", explanation: "Exige de cibler précisément les investissements" }
    ]
  },
  {
    id: "abundant_resources",
    question: "Votre marché principal est-il saturé ou sur le déclin ?",
    options: [
      { label: "Oui, la demande baisse ou stagne au niveau national", recommendedStrategyId: "diversification", explanation: "Il faut impérativement chercher de nouveaux relais de croissance (DAS) pour réemployer vos capitaux et diviser vos risques." },
      { label: "Non, notre marché historique est encore dynamique", recommendedStrategyId: "specialisation", explanation: "Il est préférable de réinvestir votre cash dans votre coeur de métier pour accentuer vos économies d'échelle et distancer vos concurrents." }
    ]
  },
  {
    id: "restricted_resources",
    question: "Le niveau de concurrence sur votre marché domestique est-il intenable ?",
    options: [
      { label: "Oui, la guerre des prix locale détruit nos marges", recommendedStrategyId: "concentration", explanation: "Fuyez le marché global et focalisez-vous sur une niche étroite délaissée par les géants, où vos ressources réduites suffiront à vous imposer." },
      { label: "Non, mais nous avons accumulé des activités secondaires non rentables", recommendedStrategyId: "recentrage", explanation: "Engagez un recentrage immédiat : cédez vos branches périphériques pour récupérer des liquidités et préserver vos forces managériales." }
    ]
  },
  {
    id: "operations_path",
    question: "Quelle est la spécificité de vos actifs ou de vos intrants ?",
    options: [
      { label: "Forte spécificité (actifs uniques, secrets industriels, intrants très critiques)", recommendedStrategyId: "integration", explanation: "Selon Williamson, vous devez intégrer verticalement. Passer par le marché vous expose à l'opportunisme et à des pannes logistiques majeures." },
      { label: "Faible spécificité (intrants standards faciles à trouver sur le marché)", recommendedStrategyId: "externalisation", explanation: "L'externalisation est optimale. Ne mobilisez pas de capital pour des actifs non critiques ; laissez des prestataires spécialisés mutualiser les coûts." }
    ]
  },
  {
    id: "competitive_path",
    question: "Sur quoi souhaitez-vous bâtir votre avantage concurrentiel ?",
    options: [
      { label: "Sur des coûts de production imbattables et des prix bas", recommendedStrategyId: "domination_couts", explanation: "Standardisez votre offre, supprimez les options inutiles et visez de grands volumes pour écraser vos concurrents par la courbe d'expérience." },
      { label: "Sur une offre unique dotée d'une forte valeur perçue", recommendedStrategyId: "differenciation", explanation: "Investissez lourdement en R&D, design, marketing et qualité de service pour fidéliser votre clientèle et pratiquer des prix premium." }
    ]
  }
];
