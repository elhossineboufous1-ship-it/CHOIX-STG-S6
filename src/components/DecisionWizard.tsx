/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DECISION_TREE, STRATEGY_METADATA } from "../data/strategies/index";
import { 
  GitPullRequest, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  Lightbulb,
  Cpu,
  Bookmark
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PathHistory {
  nodeId: string;
  selectedOptionLabel: string;
}

export default function DecisionWizard({ onGoToStrategy }: { onGoToStrategy: (slug: string) => void }) {
  const [currentNodeId, setCurrentNodeId] = useState("root");
  const [pathHistory, setPathHistory] = useState<PathHistory[]>([]);
  const [resultStrategyId, setResultStrategyId] = useState<string | null>(null);
  const [resultExplanation, setResultExplanation] = useState<string>("");

  const currentNode = DECISION_TREE.find((n) => n.id === currentNodeId) || DECISION_TREE[0];

  const handleOptionSelect = (option: typeof currentNode.options[0]) => {
    // Save current state to history
    setPathHistory(prev => [...prev, { nodeId: currentNodeId, selectedOptionLabel: option.label }]);

    if (option.recommendedStrategyId) {
      setResultStrategyId(option.recommendedStrategyId);
      setResultExplanation(option.explanation);
    } else if (option.nextId) {
      setCurrentNodeId(option.nextId);
    }
  };

  const resetWizard = () => {
    setCurrentNodeId("root");
    setPathHistory([]);
    setResultStrategyId(null);
    setResultExplanation("");
  };

  // Get result strategy metadata
  const recommendedStrategy = resultStrategyId 
    ? STRATEGY_METADATA.find(s => s.slug === resultStrategyId)
    : null;

  return (
    <div className="bg-white border border-[#E5E1DA] rounded-sm p-6 shadow-xs text-[#1A1A1A]" id="wizard-root">
      
      {/* Title */}
      <div className="border-b border-[#E5E1DA] pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#B45309]/10 text-[#B45309] rounded-none border border-[#B45309]/20">
            <GitPullRequest className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">Arbre de Décision Stratégique</h2>
            <p className="text-xs text-[#1A1A1A]/70 font-light">Diagnostiquez la situation d'une entreprise et découvrez la stratégie optimale</p>
          </div>
        </div>
        
        {pathHistory.length > 0 && (
          <button
            onClick={resetWizard}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm text-xs text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-white transition-all font-mono"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#B45309]" />
            Réinitialiser
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Path Trace */}
        <div className="lg:col-span-4 bg-[#FAF9F6]/50 border border-[#E5E1DA] rounded-sm p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono font-bold text-[#1A1A1A]/70 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#B45309]" />
              Traceur de Choix
            </h3>
            
            {pathHistory.length === 0 ? (
              <p className="text-xs text-[#1A1A1A]/50 font-light leading-relaxed italic">
                Aucun choix effectué. Répondez aux questions de l'arbre pour tracer le cheminement logique.
              </p>
            ) : (
              <div className="space-y-4 relative pl-3 border-l border-[#E5E1DA]">
                {pathHistory.map((history, idx) => {
                  const node = DECISION_TREE.find(n => n.id === history.nodeId);
                  return (
                    <div key={idx} className="relative group text-left">
                      {/* Node Indicator Dot */}
                      <span className="absolute -left-[16px] top-1.5 w-2 h-2 rounded-full bg-[#B45309]/60 group-hover:bg-[#B45309] transition-colors" />
                      <span className="text-[10px] font-mono text-[#1A1A1A]/50 block uppercase">Question {idx + 1}</span>
                      <p className="text-xs text-[#1A1A1A] font-semibold line-clamp-1 mt-0.5">{node?.question}</p>
                      <div className="text-xs text-[#B45309] font-light mt-1 flex items-center gap-1 bg-[#B45309]/5 p-1 rounded-sm border border-[#B45309]/10 w-fit">
                        <CheckCircle2 className="w-3 h-3 text-[#B45309]" />
                        {history.selectedOptionLabel}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {resultStrategyId && recommendedStrategy && (
            <div className="mt-6 border-t border-[#E5E1DA] pt-4">
              <div className="bg-white border border-[#E5E1DA] p-3 rounded-sm flex items-center gap-2 text-xs text-[#1A1A1A]/80">
                <Bookmark className="w-4 h-4 text-[#B45309]" />
                <span>Diagnostic Complété</span>
              </div>
            </div>
          )}
        </div>

        {/* Right column: Interactive Frame */}
        <div className="lg:col-span-8 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {!resultStrategyId ? (
              <motion.div
                key={currentNodeId}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                {/* Question bubble */}
                <div className="bg-[#FAF9F6] p-6 rounded-sm border border-[#E5E1DA] relative">
                  <span className="absolute top-3 right-3 text-[10px] font-mono text-[#B45309] bg-[#B45309]/10 px-2 py-0.5 rounded-sm">
                    Étape {pathHistory.length + 1}
                  </span>
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-6 h-6 text-[#B45309] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-lg font-serif font-bold text-[#1A1A1A] tracking-tight">
                        {currentNode.question}
                      </h3>
                      <p className="text-xs text-[#1A1A1A]/70 mt-1 font-light">
                        Analysez l'état actuel de votre entité ou étude de cas pour sélectionner l'option correspondante.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Options List */}
                <div className="grid grid-cols-1 gap-3.5">
                  {currentNode.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      className="w-full text-left p-4 bg-white hover:bg-[#FAF9F6] border border-[#E5E1DA] hover:border-[#1A1A1A] rounded-sm transition-all duration-200 group flex items-center justify-between gap-4"
                    >
                      <div className="flex-1">
                        <span className="font-serif font-bold text-sm text-[#1A1A1A] group-hover:text-[#B45309] transition-colors block">
                          {option.label}
                        </span>
                        <p className="text-xs text-[#1A1A1A]/70 font-light mt-1">
                          {option.explanation}
                        </p>
                      </div>
                      <div className="p-2 rounded-sm bg-[#FAF9F6] group-hover:bg-[#B45309]/10 group-hover:text-[#B45309] text-[#1A1A1A]/60 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </button>
                  ))}
                </div>

              </motion.div>
            ) : (
              /* Recommendation card */
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="bg-[#FAF9F6] border-2 border-[#B45309]/30 p-8 rounded-sm space-y-6 shadow-xs"
              >
                <div className="flex items-center gap-4 border-b border-[#E5E1DA] pb-5">
                  <div className="p-4 bg-[#1A1A1A] text-white rounded-none shadow-sm">
                    <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-[#B45309] uppercase tracking-wider block">
                      Recommandation Stratégique
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] tracking-tight">
                      {recommendedStrategy?.name}
                    </h3>
                  </div>
                </div>

                {/* Economic explanation */}
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-sm border border-[#E5E1DA]">
                    <h4 className="text-xs font-mono font-bold text-[#1A1A1A]/70 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                      Justification Économique d'Académie
                    </h4>
                    <p className="text-sm text-[#1A1A1A] leading-relaxed font-light font-serif italic">
                      "{resultExplanation}"
                    </p>
                  </div>

                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-light">
                    Vous pouvez étudier de manière exhaustive cette stratégie dans notre manuel interactif de 15 chapitres pour comprendre ses variantes, théories économiques (Williamson, Penrose, Porter) et ses cas d'examen marocains.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => onGoToStrategy(resultStrategyId)}
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/90 rounded-sm text-sm font-bold transition-all"
                  >
                    📖 Ouvrir le Manuel complet
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={resetWizard}
                    className="px-5 py-3 bg-white border border-[#E5E1DA] text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-[#FAF9F6] rounded-sm text-sm font-semibold transition-colors"
                  >
                    Recommencer le diagnostic
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
