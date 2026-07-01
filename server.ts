/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your Secrets in settings.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Evaluation endpoint for Case Studies
app.post("/api/exam/evaluate", async (req, res) => {
  try {
    const { caseTitle, scenarioText, questions, studentAnswers } = req.body;

    if (!studentAnswers || Object.keys(studentAnswers).length === 0) {
      res.status(400).json({ error: "Aucune réponse fournie à évaluer." });
      return;
    }

    const ai = getGenAI();

    // Format Q&A for prompt
    let qAndAString = "";
    questions.forEach((q: string, idx: number) => {
      const answer = studentAnswers[q] || "Non répondu";
      qAndAString += `\nQUESTION ${idx + 1}: ${q}\nRÉPONSE DE L'ÉTUDIANT: ${answer}\n---`;
    });

    const prompt = `
Tu es un professeur d'université d'élite de renommée mondiale en Management Stratégique (Niveau Master 2 et MBA). 
Tu corriges un examen universitaire rigoureux basé sur l'étude de cas suivante :

TITRE DU CAS: ${caseTitle}
CONTEXTE: ${scenarioText}

Voici les questions posées à l'étudiant et les réponses qu'il a rédigées :
${qAndAString}

Analyse chaque réponse rédigée avec la plus grande rigueur académique en français. Rédige un rapport d'évaluation extrêmement riche, formateur et constructif au format Markdown. 

Le rapport doit obligatoirement respecter la structure suivante :

# 📋 Rapport d'Évaluation de l'Examen

## 🎯 Note Globale
Affiche une note globale sur 20 (ex: 14/20) avec une appréciation générale bienveillante mais extrêmement rigoureuse (comme un correcteur d'une grande école de commerce).

## 🔍 Évaluation par Question
Pour chaque question d'examen :
### Question X : [Intitulé de la question]
- **Note de la question** : [Ex: 4/5 ou 5.5/7]
- **Analyse critique** : Évalue la rigueur de la réponse de l'étudiant. Identifie s'il y a des confusions, des contresens théoriques, ou des simplifications.
- **Indices ignorés ou valorisés** : Indique si l'étudiant a su exploiter les indices cachés présents dans le texte ou s'il les a omis. Mentionne les mots-clés stratégiques attendus.
- **Réponse Modèle (Comment Répondre Parfaitement)** : Rédige la réponse académique idéale en citant les théories économiques du cours (ex: Oliver Williamson, Edith Penrose, Michael Porter, théories des ressources RBV de Barney, coopétition, etc.).

## 💡 Erreurs Classiques & Pièges du Cours identifiés
Fais un bilan des erreurs classiques d'étudiants observées dans ces réponses (ex: confondre Spécialisation et Focalisation, Intégration et Diversification, etc.).

## 📈 Conseils Personnalisés de Révision
Donne 3 à 4 pistes concrètes pour s'améliorer en méthodologie d'étude de cas de management stratégique.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ evaluation: response.text });
  } catch (error: any) {
    console.error("Gemini evaluation error:", error);
    res.status(500).json({ 
      error: "Erreur lors de la génération de l'évaluation.", 
      details: error.message || error 
    });
  }
});

// Serve frontend SPA using Vite or static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Stratégix Server] running on http://localhost:${PORT} with NODE_ENV=${process.env.NODE_ENV}`);
  });
}

startServer();
