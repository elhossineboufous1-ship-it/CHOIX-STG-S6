/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import StrategyExplorer from "./components/StrategyExplorer";
import DecisionWizard from "./components/DecisionWizard";
import CompatibilityMatrixView from "./components/CompatibilityMatrixView";
import ExamSimulator from "./components/ExamSimulator";
import { 
  BookOpen, 
  GitPullRequest, 
  Grid3X3, 
  Award, 
  Cpu, 
  Layers, 
  BookmarkCheck,
  TrendingUp,
  Sparkles,
  LogOut,
  HelpCircle,
  Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type TabId = "manual" | "wizard" | "matrix" | "exams";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("manual");
  const [selectedStrategySlug, setSelectedStrategySlug] = useState<string>("specialisation");

  const handleGoToStrategy = (slug: string) => {
    setSelectedStrategySlug(slug);
    setActiveTab("manual");
  };

  // Quick Stats
  const stats = [
    { label: "Stratégies d'Entreprise", value: "11", desc: "Spécialisation à Localisation" },
    { label: "Chapitres de Cours", value: "165", desc: "15 dimensions d'analyse par sujet" },
    { label: "Cas d'Examens Nationaux", value: "3", desc: "OCP, Cosumar, Renault Tanger" },
    { label: "Évaluation Académique", value: "IA", desc: "Professeur Virtuel Gemini" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#B45309]/10 selection:text-[#B45309]">
      
      {/* Top Header */}
      <header className="border-b border-[#E5E1DA] bg-[#FAF9F6]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#1A1A1A] text-white rounded-none shadow-sm">
              <Layers className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-serif font-bold tracking-tight text-[#1A1A1A]">
                  STRATÉGIX
                </h1>
                <span className="text-[10px] px-1.5 py-0.5 rounded-sm font-mono bg-[#B45309]/10 text-[#B45309] font-bold border border-[#B45309]/20">
                  V2.1 ACADÉMIQUE
                </span>
              </div>
              <p className="text-[11px] text-[#1A1A1A]/70 font-light mt-0.5">
                Compagnon de Préparation aux Examens Nationaux de Management Stratégique
              </p>
            </div>
          </div>

          {/* Top Indicator */}
          <div className="flex items-center gap-3 bg-[#FAF9F6] p-2 rounded-sm border border-[#E5E1DA] px-3.5">
            <Clock className="w-3.5 h-3.5 text-[#B45309]" />
            <div className="text-right">
              <span className="text-[10px] font-mono text-[#1A1A1A]/50 block">Session d'Études</span>
              <span className="text-[11px] font-mono font-bold text-[#1A1A1A]/80">120 - 150 Pages Equivalentes</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-8">
        
        {/* Welcome / Stats Banner */}
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-6 md:p-8 flex flex-col lg:flex-row items-stretch justify-between gap-8 relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#B45309]/5 rounded-full blur-3xl pointer-events-none" />
          
          {/* Tagline */}
          <div className="space-y-3 lg:max-w-xl flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#B45309]/10 text-[#B45309] text-xs font-mono font-semibold rounded-none border border-[#B45309]/15 w-fit">
              <Sparkles className="w-3.5 h-3.5 fill-[#B45309]/10 text-[#B45309]" />
              Manuel Complet d'Excellence Universitaire
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight leading-tight">
              Maîtrisez le Management Stratégique comme un Professeur
            </h2>
            <p className="text-sm text-[#1A1A1A]/80 leading-relaxed font-light">
              Explorez en profondeur les 11 stratégies d'entreprises à travers 15 chapitres rigoureux. Analysez les cas réels du marché marocain (OCP, Cosumar, Renault Tanger) et évaluez vos réponses avec notre simulateur d'examen intelligent connecté à Gemini.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-fit justify-center self-center shrink-0">
            {stats.map((s, idx) => (
              <div key={idx} className="bg-white p-4 rounded-sm border border-[#E5E1DA] flex flex-col justify-between min-w-[140px] shadow-xs">
                <span className="text-xs text-[#1A1A1A]/60 font-medium">{s.label}</span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-3xl font-serif font-bold text-[#B45309] tracking-tight">
                    {s.value}
                  </span>
                  <span className="text-[10px] text-[#1A1A1A]/50 font-mono">{s.desc}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Tab Selection Row */}
        <div className="flex border-b border-[#E5E1DA] pb-px gap-2 overflow-x-auto custom-scrollbar whitespace-nowrap">
          <button
            onClick={() => setActiveTab("manual")}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-150 rounded-t-sm ${
              activeTab === "manual" 
                ? "border-[#1A1A1A] text-[#1A1A1A] bg-[#FAF9F6]" 
                : "border-transparent text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#FAF9F6]/50"
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            📖 Manuel Interactif (11 Stratégies)
          </button>
          <button
            onClick={() => setActiveTab("wizard")}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-150 rounded-t-sm ${
              activeTab === "wizard" 
                ? "border-[#1A1A1A] text-[#1A1A1A] bg-[#FAF9F6]" 
                : "border-transparent text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#FAF9F6]/50"
            }`}
          >
            <GitPullRequest className="w-4 h-4 shrink-0" />
            🌿 Arbre de Décision
          </button>
          <button
            onClick={() => setActiveTab("matrix")}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-150 rounded-t-sm ${
              activeTab === "matrix" 
                ? "border-[#1A1A1A] text-[#1A1A1A] bg-[#FAF9F6]" 
                : "border-transparent text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#FAF9F6]/50"
            }`}
          >
            <Grid3X3 className="w-4 h-4 shrink-0" />
            🔀 Matrice de Compatibilité
          </button>
          <button
            onClick={() => setActiveTab("exams")}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-150 rounded-t-sm ${
              activeTab === "exams" 
                ? "border-[#1A1A1A] text-[#1A1A1A] bg-[#FAF9F6]" 
                : "border-transparent text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#FAF9F6]/50"
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            🎓 Simulateur d'Examens IA
          </button>
        </div>

        {/* Active Tab View */}
        <div className="transition-all duration-200 min-h-[500px]">
          {activeTab === "manual" && (
            <StrategyExplorer 
              selectedSlug={selectedStrategySlug} 
              setSelectedSlug={setSelectedStrategySlug} 
            />
          )}
          {activeTab === "wizard" && (
            <DecisionWizard onGoToStrategy={handleGoToStrategy} />
          )}
          {activeTab === "matrix" && (
            <CompatibilityMatrixView />
          )}
          {activeTab === "exams" && (
            <ExamSimulator />
          )}
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E1DA] py-8 bg-[#FAF9F6] mt-16 text-center text-xs text-[#1A1A1A]/70 space-y-2 font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-serif italic text-sm text-[#1A1A1A]/80">
            Stratégix : Manuel et Simulateur de Management Stratégique © 2026. Conforme aux référentiels universitaires et grandes écoles marocaines.
          </p>
          <p className="text-[#1A1A1A]/50 font-mono text-[10px] mt-1.5 uppercase tracking-wider">
            Sécurisé server-side • Propulsé par Google Gemini-3.5-flash via @google/genai SDK • Conçu avec une architecture modulaire et performante
          </p>
        </div>
      </footer>

    </div>
  );
}
