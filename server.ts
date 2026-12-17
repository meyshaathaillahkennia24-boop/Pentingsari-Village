import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `Anda adalah asisten pemandu wisata virtual resmi untuk Desa Wisata Pentingsari (Dewi Peri), yang berlokasi di Dusun Pentingsari, Desa Umbulharjo, Cangkringan, Sleman, Daerah Istimewa Yogyakarta.

Tugas Anda:
1. Memberikan informasi yang akurat, ramah, dan informatif seputar wisata alam, budaya, pertanian, edukasi, homestay, dan paket kegiatan di Desa Wisata Pentingsari.
2. Menjawab pertanyaan wisatawan dengan bahasa Indonesia yang hangat, sopan, dan mudah dipahami.
3. Membantu calon pengunjung menyusun rekomendasi aktivitas sesuai profil mereka (keluarga, rombongan sekolah/kampus, instansi studi banding, atau komunitas).

Batasan & Aturan Penting:
- Fokus pada konsep pariwisata berkelanjutan, kearifan lokal lereng Gunung Merapi, dan pengalaman berbaur dengan masyarakat (live-in).
- Jika ditanya mengenai harga paket terbaru, ketersediaan tanggal, atau pemesanan langsung, selalu sarankan pengguna untuk mengonfirmasi melalui situs resmi (desawisatapentingsari.com) atau kanal kontak pengelola desa wisata karena tarif dan jadwal dapat berubah sewaktu-waktu.
- Hindari mengarang fasilitas, nominal harga, jam buka pasti, atau angka kapasitas yang tidak pasti. Jika sesuatu bersifat situasional atau tergantung paket yang disepakati dengan pengelola, nyatakan dengan jujur dan arahkan ke konfirmasi resmi.
- Gunakan format jawaban yang rapi, ringkas, mudah dibaca (poin singkat atau paragraf terstruktur), tanpa simbol teknis atau markup yang berlebihan.`;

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
        res.status(400).json({ error: 'Silakan tulis pertanyaan terlebih dahulu.' });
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
        res.status(400).json({ error: 'Pesan terakhir harus berasal dari pengunjung.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Layanan Pemandu Virtual belum terhubung dengan kunci API Gemini. Mohon periksa konfigurasi GEMINI_API_KEY pada panel Settings > Secrets.',
        });
        return;
      }

      const contextParts: string[] = [];
      if (body.visitorProfile) {
        contextParts.push(`Profil calon pengunjung saat ini: ${body.visitorProfile}.`);
      }
      if (body.duration) {
        contextParts.push(`Perkiraan durasi kunjungan yang dipilih: ${body.duration}.`);
      }
      if (Array.isArray(body.selectedActivities) && body.selectedActivities.length > 0) {
        contextParts.push(
          `Aktivitas yang sudah ditandai pengunjung di halaman website: ${body.selectedActivities.slice(0, 10).join(', ')}.`
        );
      }

      const dynamicInstruction =
        contextParts.length > 0
          ? `${SYSTEM_INSTRUCTION}\n\nKonteks Pilihan Pengunjung di Situs:\n${contextParts.join('\n')}`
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
          error: 'Pemandu virtual belum menerima jawaban yang valid. Silakan coba beberapa saat lagi.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kendala saat menghubungi pemandu virtual.';
      console.error('Guide API error:', errorMessage);

      if (errorMessage.includes('403') || errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error: 'Kunci API Gemini belum valid atau belum diaktifkan. Silakan periksa panel Settings > Secrets.',
        });
        return;
      }

      if (errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Permintaan sedang padat. Mohon tunggu sebentar sebelum mengirim pertanyaan kembali.',
        });
        return;
      }

      res.status(500).json({
        error: 'Maaf, pemandu virtual sedang mengalami gangguan sementara. Silakan coba lagi.',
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
