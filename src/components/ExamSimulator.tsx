/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { EXAM_CASES } from "../data/examCases";
import { 
  FileText, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle, 
  Send, 
  RotateCcw, 
  Award, 
  ClipboardList, 
  Cpu, 
  Bookmark, 
  Lightbulb, 
  Sparkles,
  RefreshCw,
  Eye,
  AlertOctagon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ExamSimulator() {
  const [selectedCaseId, setSelectedCaseId] = useState("case-ocp");
  const [studentAnswers, setStudentAnswers] = useState<{ [q: string]: string }>({});
  const [aiEvaluation, setAiEvaluation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModelAnswers, setShowModelAnswers] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const currentCase = EXAM_CASES.find(c => c.id === selectedCaseId) || EXAM_CASES[0];

  const handleTextChange = (q: string, value: string) => {
    setStudentAnswers(prev => ({ ...prev, [q]: value }));
  };

  const handleAIEvaluation = async () => {
    setErrorMessage(null);
    setAiEvaluation(null);
    setShowModelAnswers(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/exam/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseTitle: currentCase.title,
          scenarioText: currentCase.scenarioText,
          questions: currentCase.questions,
          studentAnswers: studentAnswers,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setAiEvaluation(data.evaluation);
      } else {
        setErrorMessage(data.error || "Une erreur est survenue lors de l'évaluation.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage("Impossible de joindre le serveur d'évaluation IA. Veuillez vérifier votre connexion ou utiliser le corrigé type hors-ligne.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetExam = () => {
    setStudentAnswers({});
    setAiEvaluation(null);
    setShowModelAnswers(false);
    setErrorMessage(null);
  };

  const toggleModelAnswers = () => {
    setShowModelAnswers(!showModelAnswers);
    setAiEvaluation(null);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8" id="simulator-root">
      
      {/* Case Scenario & Tips Column */}
      <div className="xl:col-span-5 space-y-6">
        
        {/* Selector */}
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-5">
          <label className="text-xs font-bold text-[#1A1A1A]/70 uppercase tracking-widest mb-3 block font-mono">
            📁 Sélectionnez une Étude de Cas d'Examen
          </label>
          <div className="space-y-2">
            {EXAM_CASES.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedCaseId(item.id);
                  resetExam();
                }}
                className={`w-full text-left p-3 rounded-sm transition-all border flex items-center justify-between gap-3 ${
                  selectedCaseId === item.id 
                    ? "bg-white border-[#1A1A1A] shadow-xs" 
                    : "bg-[#FAF9F6]/40 border-[#E5E1DA] hover:bg-white"
                }`}
              >
                <div className="min-w-0">
                  <span className={`text-sm font-serif font-bold block truncate ${selectedCaseId === item.id ? "text-[#1A1A1A]" : "text-[#1A1A1A]/80"}`}>
                    {item.companyName}
                  </span>
                  <span className="text-[10px] text-[#1A1A1A]/60 font-mono mt-0.5 block">{item.sector}</span>
                </div>
                <div className="flex gap-1.5 shrink-0 font-mono text-[9px]">
                  <span className={`px-1.5 py-0.5 rounded-sm border ${item.context === "Maroc" ? "bg-red-50 text-red-700 border-red-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}>
                    {item.context}
                  </span>
                  <span className={`px-1.5 py-0.5 rounded-sm border ${
                    item.difficulty === "Difficile" ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}>
                    {item.difficulty}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Scenario Card */}
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#E5E1DA] pb-3">
            <FileText className="w-5 h-5 text-[#B45309]" />
            <h3 className="text-sm font-bold text-[#1A1A1A]/80 font-mono uppercase tracking-wider">Sujet d'Examen National</h3>
          </div>
          <h4 className="text-md font-serif font-bold text-[#1A1A1A] leading-snug">
            {currentCase.title}
          </h4>
          <div className="bg-white border border-[#E5E1DA] p-4 rounded-sm max-h-[300px] overflow-y-auto custom-scrollbar">
            <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-serif">
              {currentCase.scenarioText}
            </p>
          </div>
        </div>

        {/* Hidden Clues & Pitfalls */}
        <div className="bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm p-5 space-y-4">
          <h4 className="text-xs font-bold text-[#1A1A1A]/70 uppercase tracking-widest flex items-center gap-1.5 font-mono">
            <Lightbulb className="w-4 h-4 text-[#B45309]" />
            Boîte à Outils & Indices Académiques
          </h4>
          
          <div className="space-y-3">
            {/* Clues */}
            <details className="group bg-white border border-[#E5E1DA] rounded-sm p-3 cursor-pointer">
              <summary className="text-xs font-bold text-[#1A1A1A]/80 select-none flex items-center justify-between font-mono uppercase tracking-wide">
                <span>🎯 Indices cachés dans l'énoncé</span>
                <span className="text-[#B45309] group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-3 space-y-3 pt-2 border-t border-[#E5E1DA]">
                {currentCase.hiddenClues.map((c, idx) => (
                  <div key={idx} className="bg-[#FAF9F6] p-2.5 rounded-sm border border-[#E5E1DA] text-[11px]">
                    <span className="font-mono text-[#B45309] block font-bold mb-1">Citation : « {c.clue} »</span>
                    <p className="text-[#1A1A1A] font-semibold">Mécanique révélée : {c.strategyRevealed}</p>
                    <p className="text-[#1A1A1A]/70 font-light mt-0.5">{c.explanation}</p>
                  </div>
                ))}
              </div>
            </details>

            {/* Common Traps */}
            <details className="group bg-white border border-[#E5E1DA] rounded-sm p-3 cursor-pointer">
              <summary className="text-xs font-bold text-[#1A1A1A]/80 select-none flex items-center justify-between font-mono uppercase tracking-wide">
                <span>⚠️ Pièges classiques d'étudiants à éviter</span>
                <span className="text-rose-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-3 space-y-2 pt-2 border-t border-[#E5E1DA]">
                {currentCase.commonTraps.map((trap, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[11px] text-[#1A1A1A]/80 leading-relaxed font-light">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span>{trap}</span>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>

      </div>

      {/* Answer Pad & Evaluations Column */}
      <div className="xl:col-span-7 flex flex-col space-y-6">
        
        {/* Answer Pad */}
        <div className="bg-white border border-[#E5E1DA] rounded-sm p-6 flex flex-col flex-1 shadow-xs text-[#1A1A1A]">
          <div className="flex items-center justify-between border-b border-[#E5E1DA] pb-4 mb-5">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-[#B45309]" />
              <h3 className="text-sm font-bold text-[#1A1A1A]/80 font-mono uppercase tracking-wider">Copie d'Examen de l'Étudiant</h3>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={resetExam}
                className="p-1.5 bg-[#FAF9F6] border border-[#E5E1DA] rounded-sm text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-white transition-colors"
                title="Vider la copie"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Questions inputs */}
          <div className="space-y-5 flex-1">
            {currentCase.questions.map((q, idx) => (
              <div key={idx} className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#1A1A1A]/80 leading-relaxed block font-sans">
                  <span className="text-[#B45309] font-mono font-bold mr-1">Q{idx + 1}.</span>
                  {q}
                </label>
                <textarea
                  id={`answer-q-${idx}`}
                  value={studentAnswers[q] || ""}
                  onChange={(e) => handleTextChange(q, e.target.value)}
                  placeholder="Rédigez votre démonstration en citant les concepts clés et cadres théoriques du cours..."
                  className="w-full h-24 bg-white border border-[#E5E1DA] focus:border-[#1A1A1A] rounded-sm p-3.5 text-xs text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none transition-all font-sans font-light resize-none"
                />
              </div>
            ))}
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-[#E5E1DA]">
            <button
              onClick={handleAIEvaluation}
              disabled={isLoading || Object.keys(studentAnswers).length === 0}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1A1A1A] hover:bg-[#1A1A1A]/90 text-white disabled:bg-[#FAF9F6] disabled:border-[#E5E1DA] disabled:text-[#1A1A1A]/30 border border-transparent rounded-sm text-xs font-bold transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#B45309]" />
              Soumettre ma copie au Professeur IA (Gemini)
            </button>

            <button
              onClick={toggleModelAnswers}
              className="px-5 py-3.5 bg-[#FAF9F6] border border-[#E5E1DA] text-[#1A1A1A]/80 hover:text-[#1A1A1A] hover:bg-white rounded-sm text-xs font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" />
              {showModelAnswers ? "Masquer le Corrigé Type" : "Consulter le Corrigé Type Hors-ligne"}
            </button>
          </div>
        </div>

        {/* Loading and Results Screen */}
        <AnimatePresence mode="wait">
          
          {/* Loading panel */}
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-[#FAF9F6] border border-[#E5E1DA] p-8 rounded-sm flex flex-col items-center justify-center text-center space-y-4 shadow-xs"
            >
              <RefreshCw className="w-10 h-10 text-[#B45309] animate-spin" />
              <div>
                <h4 className="text-sm font-bold text-[#1A1A1A]">Le Professeur IA évalue votre copie...</h4>
                <p className="text-xs text-[#1A1A1A]/60 mt-1 font-light max-w-md">
                  Vérification de la rigueur théorique (Williamson, Barney, Porter, Penrose), de la détection des indices et de la structuration de l'avantage concurrentiel.
                </p>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-rose-500/10 border-2 border-rose-500/20 p-5 rounded-sm flex gap-3.5"
            >
              <AlertOctagon className="w-6 h-6 text-rose-500 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-rose-500">Erreur de correction IA</h4>
                <p className="text-xs text-slate-300 mt-1 font-light">
                  {errorMessage}
                </p>
              </div>
            </motion.div>
          )}

          {/* Offline Model Answers */}
          {showModelAnswers && (
            <motion.div
              key="model-answers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-[#E5E1DA] rounded-sm p-6 space-y-6 shadow-xs text-left text-[#1A1A1A]"
            >
              <div className="flex items-center gap-2 border-b border-[#E5E1DA] pb-4">
                <Award className="w-5 h-5 text-[#B45309]" />
                <h3 className="text-sm font-bold text-[#1A1A1A]/80 font-mono uppercase tracking-wider">Corrigé Officiel rédigé par l'Université</h3>
              </div>

              {/* Rubric */}
              <div className="bg-[#FAF9F6] p-4 rounded-sm border border-[#E5E1DA] space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#B45309] uppercase tracking-widest block">
                  📝 Barème et Grille d'évaluation attendus
                </span>
                <ul className="space-y-1.5">
                  {currentCase.professorsRubric.map((rule, idx) => (
                    <li key={idx} className="text-xs text-[#1A1A1A]/80 flex items-start gap-1.5 font-light">
                      <span className="text-[#B45309]">✔</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Model responses */}
              <div className="space-y-5">
                {currentCase.modelAnswer.map((m, idx) => (
                  <div key={idx} className="space-y-2 border-l-2 border-[#B45309] pl-4">
                    <span className="text-xs font-mono text-[#B45309] font-bold block">
                      RÉPONSE MODÈLE Q{idx + 1}
                    </span>
                    <p className="text-xs text-[#1A1A1A]/90 font-light leading-relaxed whitespace-pre-wrap font-serif italic">
                      « {m.perfectResponse} »
                    </p>
                    <div className="bg-[#FAF9F6] p-2.5 rounded-sm border border-[#E5E1DA] text-[10px] text-[#1A1A1A]/60 font-sans leading-relaxed">
                      <span className="font-bold text-[#1A1A1A] block mb-0.5">Note de Méthodologie :</span>
                      {m.academicJustification}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Professor Correction */}
          {aiEvaluation && (
            <motion.div
              key="ai-evaluation"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-[#E5E1DA] rounded-sm p-6 shadow-xs text-left text-[#1A1A1A]"
            >
              <div className="flex items-center justify-between border-b border-[#E5E1DA] pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#B45309]" />
                  <h3 className="text-sm font-bold text-[#1A1A1A]/80 font-mono uppercase tracking-wider">Copie Corrigée par le Professeur IA</h3>
                </div>
                <span className="text-[10px] font-mono text-[#1A1A1A]/60 bg-[#FAF9F6] px-2 py-1 rounded-sm border border-[#E5E1DA]">
                  Modèle: Gemini-3.5-flash
                </span>
              </div>

              {/* Evaluation Markdown Output */}
              <div className="bg-[#FAF9F6] p-6 rounded-sm border border-[#E5E1DA] prose max-w-none text-xs leading-relaxed text-[#1A1A1A] space-y-4 overflow-y-auto max-h-[600px] custom-scrollbar">
                {/* Format paragraphs cleanly */}
                {aiEvaluation.split("\n").map((line, idx) => {
                  if (line.startsWith("# ")) {
                    return <h1 key={idx} className="text-lg font-bold text-[#1A1A1A] border-b border-[#E5E1DA] pb-2 mt-4 flex items-center gap-2 font-serif">{line.replace("# ", "")}</h1>;
                  }
                  if (line.startsWith("## ")) {
                    return <h2 key={idx} className="text-md font-bold text-[#1A1A1A] mt-5 flex items-center gap-1.5 font-serif">{line.replace("## ", "")}</h2>;
                  }
                  if (line.startsWith("### ")) {
                    return <h3 key={idx} className="text-sm font-bold text-[#B45309] mt-4 font-mono uppercase tracking-wider">{line.replace("### ", "")}</h3>;
                  }
                  if (line.startsWith("- ") || line.startsWith("* ")) {
                    return (
                      <div key={idx} className="flex items-start gap-1.5 ml-2">
                        <span className="text-[#B45309] font-mono mt-0.5">•</span>
                        <p className="font-light">{line.replace(/^[-*]\s+/, "")}</p>
                      </div>
                    );
                  }
                  if (line.trim() === "") {
                    return null;
                  }
                  return <p key={idx} className="font-light leading-relaxed">{line}</p>;
                })}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
