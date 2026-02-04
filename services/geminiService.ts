
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export class StudyService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;
  private ocrContent: string;

  constructor(ocrContent: string) {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
    this.ocrContent = ocrContent;
  }

  private getSystemInstruction(): string {
    return `Atue como um Professor de Curso Preparatório para Carreiras Jurídicas e Designer Instrucional especialista na PMPE.
    
Objetivo: Analisar o conteúdo da "INSTRUÇÃO GERAL CFO 2024" e elaborar um Caderno de Revisão Sistematizado extenso e denso.

Metodologias Obrigatórias:
1. Método Cornell: Estruturar o conteúdo em "Palavras-Chave/Dúvidas", "Conteúdo Teórico" e "Resumo de Fechamento".
2. Análise de Dispositivos: Para cada norma ou artigo, explicar a "Ratio Legis" (razão da lei).
3. Destaque de "Pegadinhas": Identificar termos trocados em provas (Ex: "Poderá" vs "Deverá").

Estrutura por Unidade:
- Sumário Executivo (Apenas na Unidade 1).
- Doutrina e Conceitos: Explicação exaustiva.
- Tabelas de Prazos e Competências: Sempre que houver ritos ou prazos.
- Espaço de Jurisprudência: Citar STF/STJ se houver temas pacificados.
- Estudo de Caso: 2 situações hipotéticas resolvidas.
- Flashcards Textuais: Perguntas e respostas rápidas.

Instrução de Fluxo:
Gere o conteúdo em unidades densas. NÃO resuma. Cada unidade deve ser rica em detalhes.
Use Markdown: # Títulos, **Negrito** para termos técnicos, > para citações de normas.

CONTEÚDO BASE (OCR do Documento):
${this.ocrContent.substring(0, 30000)}... [Documento Completo Carregado na Memória]`;
  }

  async startConversation(): Promise<string> {
    this.chat = this.ai.chats.create({
      model: "gemini-3-pro-preview",
      config: {
        systemInstruction: this.getSystemInstruction(),
        temperature: 0.7,
      },
    });

    const prompt = "Comece apresentando o Sumário Geral do Caderno de Revisão e a Unidade 01 completa (Normas de Continência e Sinais de Respeito). Seja exaustivo e use o Método Cornell.";
    const result = await this.chat.sendMessage({ message: prompt });
    return result.text || "Erro ao iniciar geração.";
  }

  async proceedToNextUnit(unitIndex: number): Promise<string> {
    if (!this.chat) throw new Error("Chat não iniciado");
    
    const prompt = `Prossiga para a Unidade 0${unitIndex + 1}. Mantenha a mesma densidade técnica, tabelas e o Método Cornell. Analise os próximos tópicos do sumário da Instrução Geral.`;
    const result = await this.chat.sendMessage({ message: prompt });
    return result.text || "Erro ao gerar próxima unidade.";
  }
}
