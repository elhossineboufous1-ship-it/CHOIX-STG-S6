/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrategyChapter } from "../../types";
import { GROWTH_CHAPTERS } from "./growth";
import { INTEGRATION_OUTSOURCING_CHAPTERS } from "./integration_outsourcing";
import { GENERIC_CHAPTERS } from "./generic";
import { DEPLOYMENT_CHAPTERS } from "./deployment";

const ALL_CHAPTERS_MAP: { [strategySlug: string]: { [chapterId: number]: StrategyChapter } } = {
  ...GROWTH_CHAPTERS,
  ...INTEGRATION_OUTSOURCING_CHAPTERS,
  ...GENERIC_CHAPTERS,
  ...DEPLOYMENT_CHAPTERS,
};

export function getChaptersForStrategy(strategySlug: string): { [chapterId: number]: StrategyChapter } {
  const chapters = ALL_CHAPTERS_MAP[strategySlug];
  if (chapters) {
    return chapters;
  }

  // Fallback if some strategy chapters are loaded dynamically or aren't defined yet
  const fallbackChapters: { [chapterId: number]: StrategyChapter } = {};
  for (let i = 1; i <= 15; i++) {
    fallbackChapters[i] = {
      id: i,
      title: `Chapitre ${i} - Contenu Académique`,
      content: `Le contenu approfondi pour ce chapitre sur la stratégie de ${strategySlug} est en cours de structuration académique complète. Veuillez vous référer aux autres chapitres rédigés ou utiliser le simulateur d'examens pour de grandes démonstrations théoriques réelles (Williamson, Porter, Penrose, Barney).`,
      academicInsight: "Astuce du professeur : Pensez toujours à lier l'avantage concurrentiel aux ressources et compétences de l'entreprise (RBV - Barney).",
    };
  }
  return fallbackChapters;
}
