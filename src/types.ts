/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StrategyChapter {
  id: number;
  title: string;
  content: string;
  academicInsight?: string; // Professor's secret tip
  keyDiagram?: string; // Custom visual structure representation
}

export interface StrategyDetails {
  id: string;
  name: string;
  slug: string;
  category: "Croissance" | "Manœuvre" | "Générique" | "Déploiement";
  tagline: string;
  iconName: string;
  academicImportance: "Critique" | "Moyenne" | "Avancée";
  chapters: { [key: number]: StrategyChapter };
  mindMap: {
    core: string;
    branches: { title: string; items: string[] }[];
  };
  keyMetrics: { label: string; value: string; desc: string }[];
}

export interface ExamCase {
  id: string;
  title: string;
  companyName: string;
  sector: string;
  context: "Maroc" | "International";
  difficulty: "Facile" | "Moyen" | "Difficile";
  scenarioText: string;
  questions: string[];
  hiddenClues: { clue: string; strategyRevealed: string; explanation: string }[];
  commonTraps: string[];
  modelAnswer: {
    question: string;
    perfectResponse: string;
    academicJustification: string;
  }[];
  professorsRubric: string[];
}

export interface CompatibilityCell {
  strategyA: string;
  strategyB: string;
  status: "COMPATIBLE" | "INCOMPATIBLE" | "CONDITIONNEL";
  explanation: string;
  academicTheory: string;
}

export interface DecisionNode {
  id: string;
  question: string;
  options: {
    label: string;
    nextId?: string | null; // null if it leads to a strategy result
    recommendedStrategyId?: string; // result strategy id
    explanation: string;
  }[];
}
