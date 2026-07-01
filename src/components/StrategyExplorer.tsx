/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { STRATEGY_METADATA } from "../data/strategies/index";
import { getChaptersForStrategy } from "../data/strategies/chapterLoader";
import { 
  BookOpen, 
  Target, 
  Layers, 
  RotateCcw, 
  ArrowDownCircle, 
  ExternalLink, 
  Award, 
  TrendingDown, 
  Eye, 
  Globe, 
  Users, 
  MapPin,
  ChevronRight,
  Lightbulb,
  Cpu,
  Bookmark,
  TrendingUp,
  AwardIcon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Helper to map string to Icon
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Target,
  Layers,
  RotateCcw,
  ArrowDownCircle,
  ExternalLink,
  Award,
  TrendingDown,
  Eye,
  Globe,
  Users,
  MapPin
};

export default function StrategyExplorer({ 
  selectedSlug, 
  setSelectedSlug 
}: { 
  selectedSlug: string; 
  setSelectedSlug: (slug: string) => void; 
}) {
  const [selectedChapter, setSelectedChapter] = useState(1);

  const currentMeta = STRATEGY_METADATA.find(s => s.slug === selectedSlug) || STRATEGY_METADATA[0];
  const chapters = getChaptersForStrategy(currentMeta.slug);
  const currentChapterData = chapters[selectedChapter] || chapters[1];

  const StrategyIcon = iconMap[currentMeta.iconName] || Target;

  const chapterTitles: { [key: number]: string } = {
    1: "Définition approfondie",
    2: "Pourquoi cette stratégie existe-t-elle ?",
    3: "La logique économique",
    4: "Quand choisir cette stratégie ?",
    5: "Quand NE PAS choisir cette stratégie ?",
    6: "Les variantes",
    7: "Les avantages",
    8: "Les risques",
    9: "Comment la reconnaître dans les cas ?",
    10: "Construction des questions de profs",
    11: "Comment répondre parfaitement ?",
    12: "Les erreurs fréquentes",
    13: "Comparaison & Compatibilité",
    14: "Exemples réels (Maroc & Int.)",
    15: "Grandes études de cas"
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="manual-root">
      {/* Sidebar: Strategy Selector */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-5 shadow-xs">
          <h3 className="text-xs font-bold text-[#1A1A1A]/80 uppercase tracking-widest mb-4 flex items-center gap-2 font-mono">
            <Cpu className="w-4 h-4 text-[#B45309]" />
            Portefeuille de Stratégies
          </h3>
          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-2 custom-scrollbar">
            {STRATEGY_METADATA.map((strat) => {
              const Icon = iconMap[strat.iconName] || Target;
              const isSelected = strat.slug === selectedSlug;
              return (
                <button
                  key={strat.slug}
                  id={`btn-${strat.slug}`}
                  onClick={() => {
                    setSelectedSlug(strat.slug);
                    setSelectedChapter(1); // Reset to chapter 1
                  }}
                  className={`w-full text-left p-3.5 rounded-sm transition-all duration-200 flex items-start gap-3.5 border ${
                    isSelected 
                      ? "bg-white border-[#1A1A1A] shadow-xs" 
                      : "bg-[#FAF9F6]/40 border-[#E5E1DA] hover:bg-white"
                  }`}
                >
                  <div className={`p-2 rounded-sm ${isSelected ? "bg-[#B45309]/10 text-[#B45309]" : "bg-white text-[#1A1A1A]/60 border border-[#E5E1DA]"}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className={`font-serif font-bold text-sm truncate ${isSelected ? "text-[#1A1A1A]" : "text-[#1A1A1A]/80"}`}>
                        {strat.name}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-sm font-mono border ${
                        strat.category === "Croissance" ? "bg-blue-50 text-blue-700 border-blue-200" :
                        strat.category === "Générique" ? "bg-purple-50 text-purple-700 border-purple-200" :
                        strat.category === "Manœuvre" ? "bg-amber-50 text-amber-700 border-amber-200" :
                        "bg-teal-50 text-teal-700 border-teal-200"
                      }`}>
                        {strat.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#1A1A1A]/60 line-clamp-1 mt-0.5 font-light">
                      {strat.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Mind-map or Key metrics panel */}
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-5 space-y-4">
          <h4 className="text-xs font-bold text-[#1A1A1A]/80 uppercase tracking-widest flex items-center gap-1.5 font-mono">
            <TrendingUp className="w-4 h-4 text-[#B45309]" />
            Métriques d'Impact Économique
          </h4>
          <div className="grid grid-cols-1 gap-3">
            {currentMeta.keyMetrics.map((m, idx) => (
              <div key={idx} className="bg-white p-3 rounded-sm border border-[#E5E1DA]">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-[#1A1A1A]/70 font-medium">{m.label}</span>
                  <span className="text-xs font-mono font-bold text-[#B45309] bg-[#B45309]/10 px-1.5 py-0.5 rounded-sm">
                    {m.value}
                  </span>
                </div>
                <p className="text-[11px] text-[#1A1A1A]/60 mt-1 font-light leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content: 15 Chapter Book */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        <div className="bg-white border border-[#E5E1DA] rounded-sm p-6 shadow-xs flex flex-col flex-1">
          
          {/* Header of selected Strategy */}
          <div className="border-b border-[#E5E1DA] pb-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#B45309]/10 text-[#B45309] rounded-none border border-[#B45309]/20">
                <StrategyIcon className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">
                    {currentMeta.name}
                  </h2>
                  <span className="text-[10px] bg-[#FAF9F6] text-[#1A1A1A]/80 px-2 py-0.5 rounded-sm border border-[#E5E1DA] font-mono">
                    Importance: {currentMeta.academicImportance}
                  </span>
                </div>
                <p className="text-sm text-[#1A1A1A]/70 mt-1 font-serif italic max-w-xl">
                  {currentMeta.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Chapters 1 to 15 Navigation Bar */}
          <div className="mb-6">
            <label className="text-xs font-bold text-[#1A1A1A]/70 uppercase tracking-widest mb-2 block font-mono">
              📚 Sommaire Interactif (15 Chapitres Académiques)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-15 gap-1 p-1 bg-[#FAF9F6] rounded-sm border border-[#E5E1DA] overflow-x-auto">
              {Array.from({ length: 15 }, (_, i) => i + 1).map((chapNum) => {
                const isActive = selectedChapter === chapNum;
                return (
                  <button
                    key={chapNum}
                    id={`chap-btn-${chapNum}`}
                    onClick={() => setSelectedChapter(chapNum)}
                    className={`p-2 text-center rounded-sm font-mono text-xs transition-all duration-150 relative ${
                      isActive 
                        ? "bg-[#1A1A1A] text-white font-bold" 
                        : "text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-white/80"
                    }`}
                    title={chapterTitles[chapNum]}
                  >
                    {chapNum}
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] text-[#1A1A1A]/70 mt-2 font-mono flex items-center gap-1 bg-[#FAF9F6] p-2 rounded-sm border border-[#E5E1DA]">
              <Bookmark className="w-3.5 h-3.5 text-[#B45309]" />
              <span className="font-bold text-[#1A1A1A]">Chapitre {selectedChapter} :</span> 
              <span className="italic">{chapterTitles[selectedChapter]}</span>
            </div>
          </div>

          {/* Chapter Content area */}
          <div className="flex-1 bg-[#FAF9F6]/50 border border-[#E5E1DA] rounded-sm p-6 relative overflow-hidden flex flex-col justify-between min-h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedSlug}-${selectedChapter}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                {/* Text Content */}
                <div className="space-y-4">
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#E5E1DA] pb-2">
                    <span className="text-[#B45309] font-mono text-sm">Ch.{selectedChapter}</span>
                    {chapterTitles[selectedChapter]}
                  </h3>
                  <div className="text-[#1A1A1A]/90 text-sm leading-relaxed font-sans font-light whitespace-pre-wrap">
                    {currentChapterData.content}
                  </div>
                </div>

                {/* Secret of the Professor callout */}
                {currentChapterData.academicInsight && (
                  <div className="mt-8 bg-[#F5F5F0] border-l-4 border-[#B45309] p-4 rounded-r-sm">
                    <div className="flex items-center gap-2 mb-1.5 text-[#1A1A1A] text-xs font-bold uppercase tracking-widest font-mono">
                      <Lightbulb className="w-4 h-4 text-[#B45309] fill-[#B45309]/10" />
                      L'Astuce du Professeur (Éléments Clés d'Examen)
                    </div>
                    <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-light font-sans italic">
                      "{currentChapterData.academicInsight}"
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quick Page turn indicators */}
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-[#E5E1DA]">
            <button
              onClick={() => setSelectedChapter(prev => Math.max(1, prev - 1))}
              disabled={selectedChapter === 1}
              className="text-xs px-3.5 py-1.5 rounded-sm border border-[#E5E1DA] text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-[#FAF9F6] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              ← Précédent
            </button>
            <span className="text-xs font-mono text-[#1A1A1A]/60">
              Page {selectedChapter} sur 15
            </span>
            <button
              onClick={() => setSelectedChapter(prev => Math.min(15, prev + 1))}
              disabled={selectedChapter === 15}
              className="text-xs px-3.5 py-1.5 rounded-sm border border-[#E5E1DA] text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-[#FAF9F6] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              Suivant →
            </button>
          </div>

        </div>

        {/* Mind Map representation */}
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-6">
          <h3 className="text-sm font-serif font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#B45309]" />
            Carte Mentale : Architecture de la Stratégie ({currentMeta.name})
          </h3>
          
          {/* Custom visually rich tree representation */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-white p-5 rounded-sm border border-[#E5E1DA]">
            {/* Core */}
            <div className="bg-[#B45309]/10 border border-[#B45309]/20 text-[#B45309] p-4 rounded-none text-center font-serif font-bold text-sm">
              {currentMeta.mindMap.core}
            </div>

            {/* Branches */}
            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentMeta.mindMap.branches.map((b, idx) => (
                <div key={idx} className="bg-[#FAF9F6]/50 p-3 rounded-sm border border-[#E5E1DA]">
                  <span className="text-[11px] font-mono font-bold text-[#1A1A1A]/80 uppercase tracking-widest block mb-2 border-b border-[#E5E1DA] pb-1">
                    {b.title}
                  </span>
                  <ul className="space-y-1.5">
                    {b.items.map((item, iIdx) => (
                      <li key={iIdx} className="text-xs text-[#1A1A1A] flex items-start gap-1.5 leading-snug">
                        <span className="text-[#B45309] text-[10px] mt-0.5">▪</span>
                        <span className="font-light">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
