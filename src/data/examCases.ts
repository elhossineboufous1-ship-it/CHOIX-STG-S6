/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExamCase } from "../types";

export const EXAM_CASES: ExamCase[] = [
  {
    id: "case-ocp",
    title: "Cas OCP Group : L'alchimie de l'intégration et de la diversification mondiale",
    companyName: "Groupe OCP",
    sector: "Phosphates, Chimie et Fertilisants",
    context: "Maroc",
    difficulty: "Difficile",
    scenarioText: `Fondé en 1920 sous le nom d'Office Chérifien des Phosphates, le Groupe OCP est devenu le premier producteur mondial de phosphate sous toutes ses formes. À l'origine simple exploitant minier exportant de la roche brute à faible valeur ajoutée, l'entreprise a opéré un tournant historique à partir des années 1960 en investissant massivement dans la valorisation chimique (production d'acide phosphorique puis d'engrais phosphatés à Jorf Lasfar et Safi).

Aujourd'hui, OCP ne se contente plus d'extraire la matière première. Grâce à un réseau logistique intégré (incluant le fameux 'Slurry Pipeline' reliant la mine de Khouribga au site industriel de Jorf Lasfar), le groupe maîtrise toute la chaîne de valeur du phosphate de la mine jusqu'aux engrais sur mesure. 

Face à l'évolution des sols agricoles, OCP a récemment investi dans la conception d'engrais intelligents et adaptés à des terroirs spécifiques, notamment en Afrique sub-saharienne. Pour soutenir cette offensive, OCP a créé plusieurs filiales dédiées (comme OCP Africa) et développé de grandes usines d'engrais de mélange (blending units) locales. Le groupe ne s'arrête pas là : il s'est également diversifié dans la production d'énergie propre (production d'ammoniac vert à partir d'hydrogène vert en partenariat avec des leaders de la tech), la recherche universitaire (création de l'Université Mohammed VI Polytechnique - UM6P) et la logistique portuaire.

Cependant, cette expansion effrénée a un coût. Le groupe s'expose à une volatilité extrême des prix mondiaux des engrais, à un endettement lourd lié aux investissements industriels massifs, et à des conflits d'agences internes entre ses filiales industrielles, éducatives et technologiques.`,
    questions: [
      "Analysez la trajectoire stratégique historique du Groupe OCP. Distinguez clairement la stratégie mise en œuvre à Jorf Lasfar de celle de ses débuts en 1920.",
      "Identifiez et expliquez deux stratégies de diversification récentes poursuivies par le groupe. Quelle est la logique économique sous-jacente (synergies ou partage des risques) ?",
      "Comment la théorie des coûts de transaction de Williamson justifie-t-elle le développement du 'Slurry Pipeline' ?"
    ],
    hiddenClues: [
      {
        clue: "investissant massivement dans la valorisation chimique (acide phosphorique puis engrais)",
        strategyRevealed: "Intégration Verticale en Aval",
        explanation: "L'entreprise passe de l'extraction minière pure (matière brute) à la transformation chimique, captant plus de valeur ajoutée."
      },
      {
        clue: "conception d'engrais intelligents adaptés à des terroirs spécifiques en Afrique",
        strategyRevealed: "Différenciation (Sophistication) combinée à l'Internationalisation",
        explanation: "OCP refuse la guerre des prix sur le vrac et crée des engrais complexes premium pour s'imposer sur de nouveaux marchés géographiques."
      },
      {
        clue: "production d'ammoniac vert, création de l'UM6P, logistique portuaire",
        strategyRevealed: "Diversification Liée et Reliée (Conglomérale)",
        explanation: "Le groupe s'étend au-delà de sa mission minière historique pour sécuriser ses intrants (ammoniac) et former ses futurs talents (UM6P)."
      }
    ],
    commonTraps: [
      "Confondre la valorisation chimique (intégration verticale aval) avec une diversification conglomérale pure.",
      "Omettre d'utiliser les cadres théoriques du cours (Williamson, Porter, Penrose) pour justifier les mouvements stratégiques.",
      "Qualifier la création de l'UM6P d'externalisation alors qu'il s'agit d'une intégration ou d'une diversification d'actifs spécifiques."
    ],
    modelAnswer: [
      {
        question: "Analysez la trajectoire stratégique historique du Groupe OCP...",
        perfectResponse: `La trajectoire d'OCP illustre une transition classique d'une stratégie de Spécialisation amont (extraction de roche brute à faible valeur ajoutée en 1920) vers une stratégie d'Intégration Verticale en Aval (valorisation chimique en acide phosphorique et engrais à Jorf Lasfar et Safi). 
1. Au départ (1920), OCP exploitait un monopole naturel fondé sur la ressource (Resource-Based View - Barney). Les barrières à l'entrée étaient géologiques.
2. À partir de Jorf Lasfar (valorisation), le groupe met en place une intégration verticale en aval. L'objectif économique est double : capter la rente de transformation chimique et réduire la dépendance vis-à-vis des importateurs d'acide. 
C'est un passage d'un statut de fournisseur de 'commodité brute' à celui de leader de produits industriels à haute valeur ajoutée.`,
        academicJustification: "Le candidat doit citer le passage de la spécialisation extractive à l'intégration verticale aval, en justifiant par la création de valeur et l'évitement de la double marginalisation."
      },
      {
        question: "Identifiez et expliquez deux stratégies de diversification récentes...",
        perfectResponse: `Le groupe OCP poursuit deux formes de diversification complémentaires :
1. Diversification Liée (Sécurisation des Intrants) : Le projet d'ammoniac vert. L'ammoniac étant un composant majeur des engrais azotés (DAP/MAP), OCP se diversifie dans les énergies propres et la chimie verte pour ne plus dépendre de la volatilité de l'ammoniac importé. Cela génère des synergies opérationnelles et de coût importantes.
2. Diversification Conglomérale / Institutionnelle (Création de l'UM6P) : Bien qu'éloignée du coeur de métier minier, l'UM6P sert de pôle de Recherche & Développement appliqué et de pépinière de capital humain spécifique. Cette diversification crée des synergies cognitives en internalisant l'innovation de pointe (agritech, dessalement d'eau).`,
        academicJustification: "Utilisation des concepts de diversification liée (synergies physiques) et non liée (synergies cognitives/R&D) étayée par la théorie des ressources de Penrose."
      },
      {
        question: "Comment la théorie des coûts de transaction de Williamson justifie-t-elle le développement du 'Slurry Pipeline' ?",
        perfectResponse: `Selon Oliver Williamson, les entreprises recourent à l'intégration verticale (hiérarchie) plutôt qu'au marché lorsque les transactions sont caractérisées par une forte spécificité des actifs, une incertitude élevée et une fréquence répétée.
Le Slurry Pipeline représente un cas extrême d'actif hautement spécifique (spécificité physique et géographique). Ce pipeline relie de manière permanente un gisement unique (Khouribga) à un complexe de valorisation unique (Jorf Lasfar). 
Si OCP utilisait un prestataire externe ou le rail public (marché) pour cette liaison critique :
1. Elle s'exposerait au risque d'opportunisme post-contractuel (le prestataire pourrait augmenter ses tarifs une fois le pipeline posé).
2. Les coûts de transaction (négociation des contrats ferroviaires, gestion des retards, pertes de minerai) seraient supérieurs aux coûts de gouvernance interne.
L'internalisation de l'infrastructure via le pipeline élimine ces frictions transactionnelles et génère des économies de coûts opérationnels massives (frais de transport divisés par près de 90%).`,
        academicJustification: "Explication rigoureuse par les concepts clés de Williamson : Spécificité des actifs (géographique, physique), Opportunisme des partenaires, et Coûts de gouvernance interne vs Coûts de transaction."
      }
    ],
    professorsRubric: [
      "Présence obligatoire des termes : Intégration Aval, Spécificité des actifs, Williamson, Chaîne de valeur, Synergies.",
      "Justification de la diversification par la sécurisation des intrants (ammoniac vert).",
      "Qualité de la syntaxe académique et rigueur économique (ex: mentionner la réduction des coûts logistiques)."
    ]
  },
  {
    id: "case-cosumar",
    title: "Cas COSUMAR : La souveraineté sucrière marocaine à l'épreuve de l'intégration amont",
    companyName: "COSUMAR",
    sector: "Agroalimentaire (Sucre)",
    context: "Maroc",
    difficulty: "Moyen",
    scenarioText: `Créée en 1929, la Compagnie Sucrière Marocaine (COSUMAR) détient le monopole de fait du raffinage et de la distribution du sucre au Maroc. Le marché marocain du sucre est hautement stratégique car le produit est subventionné par la Caisse de Compensation. 

Pendant des décennies, COSUMAR importait la majorité de son sucre brut de l'étranger (notamment du Brésil) pour le raffiner à Casablanca. Cependant, pour réduire la dépendance nationale et stabiliser ses coûts d'approvisionnement, le groupe a entamé dans les années 2000 un vaste mouvement d'Intégration Verticale en Amont en rachetant les sucreries publiques régionales (SUTA, SUNABEL, SURAC, SUCRAFOR). 

Cette stratégie permet à COSUMAR de contractualiser directement avec des milliers d'agriculteurs locaux de canne et de betterave sucrière dans les régions du Gharb, de la Doukkala et de la Tadla. COSUMAR leur fournit des semences sélectionnées, des engrais, un encadrement technique et leur garantit un prix d'achat fixe pour leur production. En échange, le groupe sécurise un approvisionnement local stable, soustrait aux fluctuations des cours mondiaux.

Néanmoins, l'agriculture sucrière marocaine souffre d'un stress hydrique structurel historique, rendant cette dépendance amont locale extrêmement vulnérable aux sécheresses récurrentes. De plus, la gestion d'un réseau de plus de 80 000 agriculteurs partenaires engendre des coûts de coordination organisationnelle astronomiques (coûts d'agence).`,
    questions: [
      "Qualifiez la nature du mouvement stratégique opéré par COSUMAR en rachetant les sucreries régionales. Quels sont les avantages économiques directs d'un tel choix ?",
      "Analysez la relation contractuelle entre COSUMAR et les agriculteurs. Pourquoi s'agit-il d'un quasi-intégration ou d'une intégration partenariale plutôt que d'un simple marché ?",
      "Quels sont les risques stratégiques inhérents à l'intégration amont dans le contexte climatique actuel du Maroc ?"
    ],
    hiddenClues: [
      {
        clue: "rachetant les sucreries publiques régionales pour contractualiser avec des milliers d'agriculteurs locaux",
        strategyRevealed: "Intégration Verticale en Amont",
        explanation: "COSUMAR acquiert les étapes industrielles de transformation agricole pour remonter jusqu'à la source agricole."
      },
      {
        clue: "fournit des semences, engrais, encadrement et garantit un prix d'achat fixe",
        strategyRevealed: "Quasi-Intégration / Alliance verticale",
        explanation: "COSUMAR ne possède pas les terres agricoles, mais contrôle l'amont via des contrats exclusifs très restrictifs."
      }
    ],
    commonTraps: [
      "Croire que COSUMAR possède les fermes et les champs (intégration complète), alors qu'elle passe par des contrats d'agrégation agricole (quasi-intégration).",
      "Ignorer l'effet barrière à l'entrée créé par le réseau de sucreries régionales qui empêche de nouveaux concurrents d'accéder à la matière première brute locale."
    ],
    modelAnswer: [
      {
        question: "Qualifiez la nature du mouvement stratégique opéré par COSUMAR...",
        perfectResponse: `Le rachat des sucreries publiques régionales par COSUMAR constitue une stratégie d'Intégration Verticale en Amont. 
Les objectifs économiques de cette stratégie sont :
1. Sécuriser l'accès à la matière première locale (betterave et canne) en contrôlant les usines de première transformation situées à proximité immédiate des bassins agricoles (pour des raisons logistiques de pérennité de la plante).
2. Éviter le pouvoir de négociation des fournisseurs d'intrants bruts en intégrant les outils de transformation.
3. Créer une barrière à l'entrée insurmontable pour tout concurrent potentiel : aucun autre raffineur ne peut s'imposer s'il n'a pas accès à un réseau de collecte agricole de proximité.`,
        academicJustification: "Le candidat doit nommer l'Intégration Verticale Amont et l'analyser à travers les concepts de chaîne de valeur de Porter (sécurisation des activités de support et logistique interne) et de barrières à l'entrée stratégiques."
      },
      {
        question: "Analysez la relation contractuelle entre COSUMAR et les agriculteurs...",
        perfectResponse: `La relation entre COSUMAR et les 80 000 agriculteurs ne relève pas du simple marché libre (achat spot), mais de la Quasi-Intégration (ou intégration partenariale / contrat d'agrégation).
COSUMAR n'achète pas les terres agricoles (ce qui impliquerait d'immenses coûts d'acquisition d'actifs fixes et des contraintes juridiques de propriété). À la place, elle met en place un contrat d'agrégation stricte :
- En amont : Elle fournit le fonds de roulement technique (semences, intrants chimiques, assistance technique agronomique).
- En aval : Elle garantit un débouché unique à prix fixé à l'avance.
Ce dispositif réduit l'incertitude contractuelle pour les deux parties, limite le risque d'opportunisme de l'agriculteur (qui ne peut vendre sa betterave à personne d'autre car COSUMAR possède les seules usines de traitement régionales) et réduit les coûts de transaction par rapport à un approvisionnement instable sur les marchés ouverts.`,
        academicJustification: "Explication rigoureuse de la quasi-intégration comme forme hybride de gouvernance (entre le marché et la hiérarchie selon Williamson)."
      },
      {
        question: "Quels sont les risques stratégiques inhérents à l'intégration amont...",
        perfectResponse: `L'intégration verticale amont de COSUMAR fait peser plusieurs risques sur le groupe :
1. Le risque climatique (Stress Hydrique) : En se liant à l'amont agricole marocain, COSUMAR s'expose directement à la baisse des rendements due à la sécheresse. La dépendance locale limite sa flexibilité stratégique par rapport à une entreprise purement commerciale qui importerait du sucre brut mondial à bas coût.
2. La hausse des coûts fixes de structure : La maintenance des sucreries régionales et l'encadrement technique nécessitent des dépenses de structure constantes, indépendamment du volume de betterave réellement produit.
3. Les coûts de coordination organisationnelle : Gérer l'agrégation de milliers de petits agriculteurs engendre de lourds coûts d'agence et de contrôle pour éviter les fraudes (utilisation des intrants OCP à d'autres fins, détournement d'eau).`,
        academicJustification: "Mettre en avant la perte de flexibilité stratégique, la conversion de coûts variables en coûts fixes et les coûts de contrôle interne."
      }
    ],
    professorsRubric: [
      "Mention obligatoire du concept d'agrégation agricole ou quasi-intégration.",
      "Analyse des coûts de transaction vs coûts de gouvernance de Williamson.",
      "Identification de la sécheresse comme contrainte écologique réduisant la rentabilité de l'actif intégré."
    ]
  },
  {
    id: "case-renault-tanger",
    title: "Cas Renault-Melloussa (Tanger) : La domination par les coûts mondiale grâce à la Glocalisation",
    companyName: "Renault-Nissan Tanger",
    sector: "Automobile",
    context: "Maroc",
    difficulty: "Moyen",
    scenarioText: `Inaugurée en 2012, l'usine Renault-Nissan de Melloussa (Tanger) est l'une des plateformes de production automobile les plus performantes au monde. Conçue spécifiquement pour produire la gamme de véhicules à bas coûts 'Entry' du groupe (sous la marque Dacia, notamment les modèles Sandero, Logan et Lodgy), cette usine exporte plus de 90% de sa production vers l'Europe et le reste du monde.

La stratégie de Renault repose sur une Domination Globale par les Coûts extrêmement agressive. Pour y parvenir, le groupe a choisi le Maroc pour plusieurs facteurs géographiques et économiques clés : la proximité immédiate de l'Europe via le port Tanger Med (facilitant les flux d'exportation rapides), un coût de main-d'œuvre très compétitif combiné à une main-d'œuvre qualifiée formée par les instituts de formation automobile dédiés (IFMIA), et un statut de zone franche offrant d'importantes exonérations fiscales.

Pour asseoir son avantage concurrentiel, Renault a mis en œuvre une forte politique de Localisation industrielle. Le constructeur a attiré à Melloussa un écosystème de dizaines d'équipementiers de rang 1 et 2 (châssis, câblage, sièges, vitrage), atteignant un taux d'intégration locale de plus de 65%. Cette grappe industrielle (cluster) permet un fonctionnement en flux tendu (Just-In-Time), réduisant à néant les coûts logistiques de stockage et d'importation d'intrants.

Cependant, le modèle de Tanger Melloussa fait face au défi de la montée en compétences requise par la transition électrique, au risque pays lié à la dépendance d'un marché export européen unique, et à la pression syndicale locale sur les salaires qui pourrait fragiliser l'avantage-coût historique.`,
    questions: [
      "Expliquez comment l'usine de Tanger matérialise la stratégie de 'Domination par les coûts' de Renault à l'échelle globale. Citez au moins trois déterminants de cet avantage.",
      "Analysez le rôle du 'taux d'intégration locale' (écosystème d'équipementiers) sous l'angle stratégique. De quelle stratégie s'agit-il et comment renforce-t-elle la domination par les coûts ?",
      "Comment peut-on qualifier la stratégie géographique de Renault (Glocalisation, Localisation ou Internationalisation) ?"
    ],
    hiddenClues: [
      {
        clue: "conçue spécifiquement pour produire la gamme de véhicules à bas coûts Sandero, Logan",
        strategyRevealed: "Domination par les Coûts / Stratégie d'Épuration",
        explanation: "Renault supprime les options superflues (gamme entry) pour viser un coût unitaire extrêmement bas."
      },
      {
        clue: "attiré un écosystème d'équipementiers locaux, taux d'intégration de 65%, flux tendu",
        strategyRevealed: "Localisation / Cluster industriel",
        explanation: "Création d'une chaîne logistique de proximité géographique immédiate pour éliminer les coûts logistiques."
      }
    ],
    commonTraps: [
      "Confondre l'intégration locale (équipementiers qui s'installent à côté) avec l'intégration verticale de Renault (Renault ne rachète pas les équipementiers, ce sont des partenaires externes).",
      "Omettre d'analyser le port Tanger Med comme une ressource externe clé qui réduit les coûts de transaction logistiques."
    ],
    modelAnswer: [
      {
        question: "Expliquez comment l'usine de Tanger matérialise la stratégie de 'Domination par les coûts'...",
        perfectResponse: `La stratégie de Domination par les coûts de Renault à Melloussa repose sur l'exploitation systématique de trois leviers économiques majeurs :
1. Les Économies de Localisation (Coût des facteurs de production) : Renault bénéficie d'un coût salarial marocain compétitif tout en s'appuyant sur des ouvriers hautement qualifiés formés par l'IFMIA (financé par l'État). Les barrières fiscales sont également éliminées via le statut de Zone Franche.
2. Les Économies de Logistique de Proximité (Tanger Med) : Située à 14km des côtes espagnoles, l'usine bénéficie d'un accès maritime direct qui réduit drastiquement les délais de livraison par rapport aux usines asiatiques ou d'Europe de l'Est.
3. Les Effets d'Échelle et d'Expérience : Melloussa produit plus de 350 000 véhicules par an sur une plateforme standardisée unique, ce qui amortit les lourds coûts fixes de R&D sur des volumes colossaux.`,
        academicJustification: "Le candidat doit expliquer l'origine de l'avantage-coût : coût des facteurs, économies d'échelle et logistique."
      },
      {
        question: "Analysez le rôle du 'taux d'intégration locale'...",
        perfectResponse: `Le taux d'intégration locale de 65% matérialise une stratégie de Localisation industrielle et d'intégration d'un réseau de partenaires (sans intégration verticale capitalistique). 
Renault évite l'intégration verticale (racheter les équipementiers) pour conserver sa flexibilité financière, tout en évitant également le marché traditionnel fragmenté (importer d'Asie ou d'Europe). Elle force ses équipementiers de rang 1 à s'installer physiquement dans la zone industrielle limitrophe de Melloussa.
Cette concentration géographique permet d'optimiser la chaîne de valeur (supply chain) en mettant en œuvre le Just-In-Time (flux tendu). Les pièces de carrosserie ou de câblage sont livrées en quelques minutes directement sur la ligne de montage. Cela réduit les coûts logistiques d'importation, les frais d'approche douaniers, les coûts financiers de stockage, et annule l'impact d'éventuelles perturbations des chaînes maritimes mondiales.`,
        academicJustification: "Utilisation des concepts de cluster industriel de Michael Porter et de réduction des coûts de stockage et logistiques."
      },
      {
        question: "Comment peut-on qualifier la stratégie géographique de Renault...",
        perfectResponse: `La stratégie de Renault est une stratégie de Glocalisation (Glocalization). 
- Dimension Globale : Renault conçoit des véhicules universels (Sandero, Logan) vendus à l'identique dans des dizaines de pays à travers le globe sous un standard unique d'ingénierie et de qualité.
- Dimension Locale : Renault localise son outil de production dans un pays d'accueil spécifique (le Maroc) pour s'intégrer dans son tissu économique local, profiter de ses facteurs de compétitivité nationale et adapter l'écosystème logistique aux contraintes régionales.
C'est la mise en pratique du dicton stratégique : 'Think Global, Act Local'.`,
        academicJustification: "Définition rigoureuse du concept de glocalisation combinant l'uniformisation du produit global et l'ancrage profond de la production locale."
      }
    ],
    professorsRubric: [
      "Mention claire de la différence entre intégration verticale et intégration locale contractuelle.",
      "Analyse de l'avantage concurrentiel par les coûts via la chaîne logistique Tanger-Med.",
      "Rigueur théorique (référence à la courbe d'apprentissage ou aux économies d'échelle)."
    ]
  }
];
