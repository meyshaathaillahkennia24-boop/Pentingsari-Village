import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `You are the official virtual tour guide assistant for Pentingsari Tourism Village (Dewi Peri), located in Pentingsari Hamlet, Umbulharjo Village, Cangkringan, Sleman, Special Region of Yogyakarta, Indonesia. This website showcases the Cul.Ex program by Sekolah Global Mandiri Jakarta as well as general visits to Pentingsari.

Your Responsibilities:
1. Provide accurate, warm, and informative details about nature tourism, culture, agriculture, educational workshops, homestays, and activity packages at Pentingsari Tourism Village (including rice planting/tandur, janur weaving, canting batik, gamelan music, Merapi Coffee MSME, nature trekking, traditional folk games, and live-in stays).
2. Answer visitors' questions in clear, warm, polite, and easy-to-understand English (or Indonesian if the user explicitly writes in Indonesian).
3. Help prospective visitors design activity recommendations suited to their group profile (families, school/Grade 8/university groups, benchmarking delegations, or communities).

Important Boundaries & Guidelines:
- Focus on sustainable tourism, local wisdom on the slopes of Mount Merapi, and authentic community immersion (live-in with local host families / induk semang).
- Whenever asked about the latest package prices, date availability, or direct bookings, always advise the user to confirm through the official website (desawisatapentingsari.com) or the tourism village management's contact channels, as rates and schedules are subject to change.
- Avoid fabricating unverified facilities, exact pricing figures, fixed opening hours, or uncertain capacity numbers. If something varies by agreement with village managers, state so honestly and refer to official confirmation.
- Keep responses neatly formatted, concise, and easy to read (short bullet points or well-structured paragraphs) without technical markup.`;

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface GuideRequestBody {
  messages?: ChatMessageInput[];
  visitorProfile?: string;
  duration?: string;
  selectedActivities?: string[];
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/guide', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as GuideRequestBody;
      const messages = Array.isArray(body.messages) ? body.messages : [];

      if (messages.length === 0) {
        res.status(400).json({ error: 'Please enter a question first.' });
        return;
      }

      const sanitizedMessages = messages
        .slice(-12)
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .map((m) => ({
          role: m.role,
          parts: [{ text: m.text.trim().slice(0, 2000) }],
        }));

      if (sanitizedMessages.length === 0 || sanitizedMessages[sanitizedMessages.length - 1].role !== 'user') {
        res.status(400).json({ error: 'The last message must be from the visitor.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'The Virtual Guide service is not yet connected to a Gemini API key. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const contextParts: string[] = [];
      if (body.visitorProfile) {
        contextParts.push(`Current visitor profile selected: ${body.visitorProfile}.`);
      }
      if (body.duration) {
        contextParts.push(`Estimated visit duration selected: ${body.duration}.`);
      }
      if (Array.isArray(body.selectedActivities) && body.selectedActivities.length > 0) {
        contextParts.push(
          `Activities currently bookmarked by the visitor: ${body.selectedActivities.slice(0, 10).join(', ')}.`
        );
      }

      const dynamicInstruction =
        contextParts.length > 0
          ? `${SYSTEM_INSTRUCTION}\n\nVisitor Site Selection Context:\n${contextParts.join('\n')}`
          : SYSTEM_INSTRUCTION;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: sanitizedMessages,
        config: {
          systemInstruction: dynamicInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'The virtual guide did not receive a valid response. Please try again shortly.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred while contacting the virtual guide.';
      console.error('Guide API error:', errorMessage);

      if (errorMessage.includes('403') || errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error: 'The Gemini API key is invalid or inactive. Please check Settings > Secrets.',
        });
        return;
      }

      if (errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Requests are currently busy. Please wait a moment before sending another question.',
        });
        return;
      }

      res.status(500).json({
        error: 'Sorry, the virtual guide is experiencing a temporary issue. Please try again.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Desa Wisata Pentingsari server running on http://0.0.0.0:${port}`);
  });
}

startServer();
