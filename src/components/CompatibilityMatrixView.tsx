/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { COMPATIBILITY_MATRIX, STRATEGY_METADATA } from "../data/strategies/index";
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Lightbulb, 
  Grid3X3,
  HelpCircle,
  HelpCircleIcon
} from "lucide-react";
import { motion } from "motion/react";

export default function CompatibilityMatrixView() {
  const [selectedA, setSelectedA] = useState("differenciation");
  const [selectedB, setSelectedB] = useState("domination_couts");

  // Find exact mapping or return generic fallback
  const getCompatibility = (slugA: string, slugB: string) => {
    // Check direct match
    const match = COMPATIBILITY_MATRIX.find(
      (c) => 
        (c.strategyA === slugA && c.strategyB === slugB) || 
        (c.strategyA === slugB && c.strategyB === slugA)
    );

    if (match) return match;

    // Self comparison
    if (slugA === slugB) {
      return {
        strategyA: slugA,
        strategyB: slugB,
        status: "COMPATIBLE" as const,
        explanation: "Une stratégie est évidemment compatible avec elle-même de façon absolue.",
        academicTheory: "Principe fondamental d'identité stratégique."
      };
    }

    // Generic defaults based on categories
    const metaA = STRATEGY_METADATA.find(s => s.slug === slugA);
    const metaB = STRATEGY_METADATA.find(s => s.slug === slugB);

    if (metaA?.category === "Générique" && metaB?.category === "Générique") {
      return {
        strategyA: slugA,
        strategyB: slugB,
        status: "INCOMPATIBLE" as const,
        explanation: "Les stratégies génériques de Michael Porter (coûts, différenciation, focalisation) sont conçues comme des positionnements mutuellement exclusifs pour éviter l'enlisement dans la voie médiane.",
        academicTheory: "Théorie de l'Avantage Concurrentiel (Porter, 1985)."
      };
    }

    if (slugA === "internationalisation" || slugB === "internationalisation") {
      return {
        strategyA: slugA,
        strategyB: slugB,
        status: "COMPATIBLE" as const,
        explanation: "L'internationalisation est un vecteur de déploiement géographique qui peut soutenir presque n'importe quelle stratégie industrielle amont ou aval en démultipliant l'échelle du marché.",
        academicTheory: "Paradigme OLI de John Dunning."
      };
    }

    return {
      strategyA: slugA,
      strategyB: slugB,
      status: "CONDITIONNEL" as const,
      explanation: "Cette combinaison stratégique requiert une grande coordination. Les synergies opérationnelles dépendent fortement des compétences managériales partagées et de la structure organisationnelle de l'entité.",
      academicTheory: "Théorie contingente des structures d'entreprises (Lawrence & Lorsch)."
    };
  };

  const currentCompat = getCompatibility(selectedA, selectedB);

  const getStatusColor = (status: string) => {
    if (status === "COMPATIBLE") return "text-emerald-700 bg-emerald-50 border-emerald-200";
    if (status === "INCOMPATIBLE") return "text-rose-700 bg-rose-50 border-rose-200";
    return "text-amber-700 bg-amber-50 border-amber-200";
  };

  const getStatusIcon = (status: string) => {
    if (status === "COMPATIBLE") return <CheckCircle className="w-5 h-5 text-emerald-600" />;
    if (status === "INCOMPATIBLE") return <XCircle className="w-5 h-5 text-rose-600" />;
    return <AlertTriangle className="w-5 h-5 text-amber-600" />;
  };

  return (
    <div className="bg-white border border-[#E5E1DA] rounded-sm p-6 shadow-xs text-[#1A1A1A]" id="matrix-root">
      
      {/* Title */}
      <div className="border-b border-[#E5E1DA] pb-4 mb-6 flex items-center gap-3">
        <div className="p-2.5 bg-[#B45309]/10 text-[#B45309] rounded-none border border-[#B45309]/20">
          <Grid3X3 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">Matrice de Compatibilité</h2>
          <p className="text-xs text-[#1A1A1A]/70 font-light">Croisez deux stratégies pour analyser leurs synergies ou leurs contradictions académiques</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Selectors Grid */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-5">
            <span className="text-[10px] font-mono font-bold text-[#1A1A1A]/70 uppercase tracking-widest block mb-3">
              Sélectionnez la Stratégie A
            </span>
            <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1.5 custom-scrollbar">
              {STRATEGY_METADATA.map((s) => (
                <button
                  key={`A-${s.slug}`}
                  onClick={() => setSelectedA(s.slug)}
                  className={`p-2 rounded-sm text-xs font-semibold text-left transition-all border ${
                    selectedA === s.slug 
                      ? "bg-white border-[#1A1A1A] text-[#1A1A1A] shadow-xs" 
                      : "bg-[#FAF9F6]/40 border-[#E5E1DA] text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-white"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-5">
            <span className="text-[10px] font-mono font-bold text-[#1A1A1A]/70 uppercase tracking-widest block mb-3">
              Sélectionnez la Stratégie B
            </span>
            <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1.5 custom-scrollbar">
              {STRATEGY_METADATA.map((s) => (
                <button
                  key={`B-${s.slug}`}
                  onClick={() => setSelectedB(s.slug)}
                  className={`p-2 rounded-sm text-xs font-semibold text-left transition-all border ${
                    selectedB === s.slug 
                      ? "bg-white border-[#1A1A1A] text-[#1A1A1A] shadow-xs" 
                      : "bg-[#FAF9F6]/40 border-[#E5E1DA] text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-white"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Analysis Card */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="bg-[#FAF9F6]/50 border border-[#E5E1DA] rounded-sm p-6 space-y-6 flex-1 flex flex-col justify-between shadow-xs">
            
            {/* Headers of Selected pair */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-1.5 font-serif font-bold text-sm text-[#1A1A1A]">
                  <span className="text-[#1A1A1A] bg-white border border-[#E5E1DA] px-2 py-1 rounded-sm">
                    {STRATEGY_METADATA.find(s => s.slug === selectedA)?.name}
                  </span>
                  <span className="text-[#1A1A1A]/40 font-light font-mono text-xs">vs</span>
                  <span className="text-[#1A1A1A] bg-white border border-[#E5E1DA] px-2 py-1 rounded-sm">
                    {STRATEGY_METADATA.find(s => s.slug === selectedB)?.name}
                  </span>
                </div>

                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-mono font-bold border ${getStatusColor(currentCompat.status)}`}>
                  {getStatusIcon(currentCompat.status)}
                  {currentCompat.status}
                </div>
              </div>

              {/* Theoretical Analysis explanation */}
              <div className="space-y-3">
                <p className="text-sm text-[#1A1A1A]/90 leading-relaxed font-serif italic">
                  "{currentCompat.explanation}"
                </p>
              </div>
            </div>

            {/* Theory box */}
            {currentCompat.academicTheory && (
              <div className="bg-[#F5F5F0] border-l-4 border-[#B45309] p-4 rounded-r-sm mt-6">
                <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A] font-bold uppercase tracking-widest font-mono mb-1.5">
                  <Lightbulb className="w-4 h-4 text-[#B45309]" />
                  Cadre Théorique Référent
                </div>
                <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-sans font-light">
                  {currentCompat.academicTheory}
                </p>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
